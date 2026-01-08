const Profile = require("../models/Profile");
const User = require("../models/User");
const { validationResult } = require("express-validator");

// 🔹 Get or Create Profile
exports.getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ user: req.user.id }).populate("user", "name email");
    if (!profile) {
      profile = new Profile({ user: req.user.id });
      await profile.save();
    }
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Update Profile
exports.updateProfile = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    let profile = await Profile.findOne({ user: req.user.id });
    
    if (!profile) {
      profile = new Profile({ user: req.user.id, ...req.body });
    } else {
      Object.assign(profile, req.body);
    }
    
    await profile.save();
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Get Profile by User ID
exports.getProfileByUserId = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.params.userId }).populate("user", "name email");
    if (!profile) return res.status(404).json({ msg: "Profil introuvable" });
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};



