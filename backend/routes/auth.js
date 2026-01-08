const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const authController = require("../controllers/authController");
const auth = require("../middleware/auth");

// 🔹 Register
router.post(
  "/register",
  [
    check("name", "Nom requis").not().isEmpty().trim(),
    check("email", "Email invalide").isEmail().normalizeEmail(),
    check("password", "Mot de passe min 6 caractères").isLength({ min: 6 })
  ],
  authController.register
);

// 🔹 Login
router.post(
  "/login",
  [
    check("email", "Email invalide").isEmail().normalizeEmail(),
    check("password", "Mot de passe requis").not().isEmpty()
  ],
  authController.login
);

// 🔹 Refresh Token
router.post(
  "/refresh",
  [
    check("refreshToken", "Refresh token requis").not().isEmpty()
  ],
  authController.refreshToken
);

// 🔹 Logout (protected)
router.post("/logout", auth, authController.logout);

// 🔹 Get Current User (protected)
router.get("/me", auth, authController.getMe);

module.exports = router;
