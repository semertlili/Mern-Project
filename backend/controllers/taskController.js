const Task = require("../models/Task");

// 🔹 Créer une tâche
exports.createTask = async (req, res) => {
  try {
    const task = new Task({
      ...req.body,
      createdBy: req.user.id
    });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Get Task by ID
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("project", "title description")
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");
    if (!task) return res.status(404).json({ msg: "Tâche introuvable" });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Obtenir toutes les tâches d'un projet
exports.getTasksByProject = async (req, res) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId })
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Mettre à jour une tâche
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ msg: "Tâche introuvable" });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Supprimer une tâche
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ msg: "Tâche introuvable" });
    res.json({ msg: "Tâche supprimée" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};
