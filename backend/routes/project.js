const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const auth = require("../middleware/auth");
const projectController = require("../controllers/projectController");

// All routes are protected
router.use(auth);

// 🔹 Create Project
router.post(
  "/",
  [
    check("title", "Titre requis").not().isEmpty().trim(),
    check("description").optional().isLength({ max: 1000 }).withMessage("Description trop longue"),
    check("status").optional().isIn(["planning", "in-progress", "on-hold", "completed", "cancelled"]),
    check("priority").optional().isIn(["low", "medium", "high", "urgent"]),
    check("startDate").optional().isISO8601().withMessage("Date de début invalide"),
    check("endDate").optional().isISO8601().withMessage("Date de fin invalide")
  ],
  projectController.createProject
);

// 🔹 Get All Projects
router.get("/", projectController.getProjects);

// 🔹 Get Project by ID
router.get("/:id", projectController.getProjectById);

// 🔹 Update Project
router.put(
  "/:id",
  [
    check("title").optional().not().isEmpty().trim(),
    check("description").optional().isLength({ max: 1000 }),
    check("status").optional().isIn(["planning", "in-progress", "on-hold", "completed", "cancelled"]),
    check("priority").optional().isIn(["low", "medium", "high", "urgent"]),
    check("startDate").optional().isISO8601(),
    check("endDate").optional().isISO8601()
  ],
  projectController.updateProject
);

// 🔹 Delete Project
router.delete("/:id", projectController.deleteProject);

module.exports = router;
