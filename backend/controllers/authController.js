const User = require("../models/User");
const Profile = require("../models/Profile");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");

// Helper function to generate tokens
const generateTokens = (userId) => {
  const payload = { user: { id: userId } };
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
  return { accessToken, refreshToken };
};

// 🔹 Register
exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: "Utilisateur déjà existant" });

    user = new User({ name, email, password });

    // Hasher le mot de passe
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    const { accessToken, refreshToken } = generateTokens(user.id);
    user.refreshToken = refreshToken;

    await user.save();

    // Create profile for user (1-to-1 relationship)
    const profile = new Profile({ user: user._id });
    await profile.save();

    res.json({ 
      token: accessToken,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    console.error("Register error:", err);
    // Vérifier si c'est une erreur de connexion MongoDB
    if (err.name === 'MongooseServerSelectionError' || err.message.includes('ECONNREFUSED')) {
      return res.status(503).json({ msg: "Base de données non disponible. Veuillez démarrer MongoDB ou configurer une connexion." });
    }
    res.status(500).json({ msg: "Erreur serveur", error: process.env.NODE_ENV === 'development' ? err.message : undefined });
  }
};

// 🔹 Login
exports.login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Utilisateur inexistant" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Mot de passe incorrect" });

    const { accessToken, refreshToken } = generateTokens(user.id);
    user.refreshToken = refreshToken;
    await user.save();

    res.json({ 
      token: accessToken,
      refreshToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    // Vérifier si c'est une erreur de connexion MongoDB
    if (err.name === 'MongooseServerSelectionError' || err.message.includes('ECONNREFUSED')) {
      return res.status(503).json({ msg: "Base de données non disponible. Veuillez démarrer MongoDB ou configurer une connexion." });
    }
    res.status(500).json({ msg: "Erreur serveur", error: process.env.NODE_ENV === 'development' ? err.message : undefined });
  }
};

// 🔹 Refresh Token
exports.refreshToken = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({ msg: "Refresh token requis" });
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.user.id);

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(401).json({ msg: "Refresh token invalide" });
    }

    const { accessToken, refreshToken: newRefreshToken } = generateTokens(user.id);
    user.refreshToken = newRefreshToken;
    await user.save();

    res.json({ 
      token: accessToken,
      refreshToken: newRefreshToken
    });
  } catch (err) {
    res.status(401).json({ msg: "Refresh token invalide" });
  }
};

// 🔹 Logout
exports.logout = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user) {
      user.refreshToken = "";
      await user.save();
    }
    res.json({ msg: "Déconnexion réussie" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Erreur serveur" });
  }
};

// 🔹 Get Current User
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password -refreshToken");
    const profile = await Profile.findOne({ user: req.user.id });
    
    res.json({ 
      user,
      profile: profile || null
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: "Erreur serveur" });
  }
};
