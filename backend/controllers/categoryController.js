const Category = require("../models/Category");
const Project = require("../models/Project");
const { validationResult } = require("express-validator");

// 🔹 Create Category
exports.createCategory = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const category = new Category(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    console.error(err);
    if (err.code === 11000) {
      return res.status(400).json({ msg: "Cette catégorie existe déjà" });
    }
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Get All Categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().populate("projects", "title description");
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Get Category by ID
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id).populate("projects");
    if (!category) return res.status(404).json({ msg: "Catégorie introuvable" });
    res.json(category);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Update Category
exports.updateCategory = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!category) return res.status(404).json({ msg: "Catégorie introuvable" });
    res.json(category);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Delete Category
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ msg: "Catégorie introuvable" });

    // Remove category from all projects
    await Project.updateMany(
      { categories: req.params.id },
      { $pull: { categories: req.params.id } }
    );

    await Category.findByIdAndDelete(req.params.id);
    res.json({ msg: "Catégorie supprimée" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Add Category to Project
exports.addCategoryToProject = async (req, res) => {
  try {
    const { projectId } = req.body;
    const category = await Category.findById(req.params.id);
    const project = await Project.findById(projectId);

    if (!category) return res.status(404).json({ msg: "Catégorie introuvable" });
    if (!project) return res.status(404).json({ msg: "Projet introuvable" });

    if (!project.categories.includes(req.params.id)) {
      project.categories.push(req.params.id);
      await project.save();
    }

    if (!category.projects.includes(projectId)) {
      category.projects.push(projectId);
      await category.save();
    }

    res.json({ msg: "Catégorie ajoutée au projet", project, category });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};



