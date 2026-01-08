const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const auth = require("../middleware/auth");
const commentController = require("../controllers/commentController");

// All routes are protected
router.use(auth);

// 🔹 Create Comment
router.post(
  "/",
  [
    check("content", "Contenu requis").not().isEmpty().trim(),
    check("task", "ID de la tâche requis").not().isEmpty().isMongoId().withMessage("ID de tâche invalide")
  ],
  commentController.createComment
);

// 🔹 Get Comments by Task
router.get("/:taskId", commentController.getCommentsByTask);

// 🔹 Update Comment
router.put(
  "/:id",
  [
    check("content", "Contenu requis").not().isEmpty().trim()
  ],
  commentController.updateComment
);

// 🔹 Delete Comment
router.delete("/:id", commentController.deleteComment);

module.exports = router;
