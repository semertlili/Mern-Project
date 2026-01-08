const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const auth = require("../middleware/auth");
const taskController = require("../controllers/taskController");

// All routes are protected
router.use(auth);

// 🔹 Create Task
router.post(
  "/",
  [
    check("title", "Titre requis").not().isEmpty().trim(),
    check("project", "ID du projet requis").not().isEmpty().isMongoId().withMessage("ID de projet invalide"),
    check("description").optional().isLength({ max: 1000 }).withMessage("Description trop longue"),
    check("status").optional().isIn(["todo", "in-progress", "review", "done"]),
    check("priority").optional().isIn(["low", "medium", "high", "urgent"]),
    check("dueDate").optional().isISO8601().withMessage("Date d'échéance invalide"),
    check("assignedTo").optional().isMongoId().withMessage("ID utilisateur invalide")
  ],
  taskController.createTask
);

// 🔹 Get Tasks by Project
router.get("/:projectId", taskController.getTasksByProject);

// 🔹 Get Task by ID
router.get("/task/:id", taskController.getTaskById);

// 🔹 Update Task
router.put(
  "/:id",
  [
    check("title").optional().not().isEmpty().trim(),
    check("description").optional().isLength({ max: 1000 }),
    check("status").optional().isIn(["todo", "in-progress", "review", "done"]),
    check("priority").optional().isIn(["low", "medium", "high", "urgent"]),
    check("dueDate").optional().isISO8601(),
    check("assignedTo").optional().isMongoId()
  ],
  taskController.updateTask
);

// 🔹 Delete Task
router.delete("/:id", taskController.deleteTask);

module.exports = router;
    