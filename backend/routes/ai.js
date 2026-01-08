const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const aiController = require("../controllers/aiController");
const auth = require("../middleware/auth");

// All routes are protected
router.use(auth);

// 🔹 Generate Project Description
router.post(
  "/generate-description",
  [
    check("title", "Titre requis").not().isEmpty().trim(),
    check("context").optional().isLength({ max: 500 })
  ],
  aiController.generateProjectDescription
);

// 🔹 Generate Task Suggestions for Project
router.get("/projects/:projectId/task-suggestions", aiController.generateTaskSuggestions);

// 🔹 Analyze Project Sentiment
router.get("/projects/:projectId/analyze", aiController.analyzeProjectSentiment);

// 🔹 Get Personalized Recommendations
router.get("/recommendations", aiController.getRecommendations);

module.exports = router;



