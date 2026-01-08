const express = require("express");
const router = express.Router();
const { check } = require("express-validator");
const categoryController = require("../controllers/categoryController");
const auth = require("../middleware/auth");

// All routes are protected
router.use(auth);

// 🔹 Create Category
router.post(
  "/",
  [
    check("name", "Nom de catégorie requis").not().isEmpty().trim(),
    check("description").optional().isLength({ max: 500 }).withMessage("Description trop longue"),
    check("color").optional().matches(/^#[0-9A-F]{6}$/i).withMessage("Couleur invalide (format hex)")
  ],
  categoryController.createCategory
);

// 🔹 Get All Categories
router.get("/", categoryController.getCategories);

// 🔹 Get Category by ID
router.get("/:id", categoryController.getCategoryById);

// 🔹 Update Category
router.put(
  "/:id",
  [
    check("name").optional().not().isEmpty().trim(),
    check("description").optional().isLength({ max: 500 }),
    check("color").optional().matches(/^#[0-9A-F]{6}$/i)
  ],
  categoryController.updateCategory
);

// 🔹 Delete Category
router.delete("/:id", categoryController.deleteCategory);

// 🔹 Add Category to Project
router.post(
  "/:id/projects",
  [
    check("projectId", "ID du projet requis").not().isEmpty()
  ],
  categoryController.addCategoryToProject
);

module.exports = router;



