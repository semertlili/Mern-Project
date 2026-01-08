const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const profileController = require("../controllers/profileController");
const auth = require("../middleware/auth");

// All routes are protected
router.use(auth);

// 🔹 Get current user's profile
router.get("/me", profileController.getProfile);

// 🔹 Update current user's profile
router.put(
  "/me",
  [
    check("bio").optional().isLength({ max: 500 }).withMessage("Bio trop longue (max 500 caractères)"),
    check("phone").optional().matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/).withMessage("Numéro de téléphone invalide"),
    check("website").optional().isURL().withMessage("URL invalide")
  ],
  profileController.updateProfile
);

// 🔹 Get profile by user ID
router.get("/:userId", profileController.getProfileByUserId);

module.exports = router;



