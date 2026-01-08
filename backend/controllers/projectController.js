const Project = require("../models/Project");

// 🔹 Créer un projet
exports.createProject = async (req, res) => {
  try {
    const project = new Project({
      ...req.body,
      owner: req.user.id
    });
    await project.save();
    res.json(project);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
};

// 🔹 Obtenir tous les projets de l'utilisateur
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [{ owner: req.user.id }, { collaborators: req.user.id }]
    })
      .populate("owner", "name email")
      .populate("collaborators", "name email")
      .populate("categories", "name color")
      .sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Obtenir un projet par ID
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("owner", "name email")
      .populate("collaborators", "name email")
      .populate("categories", "name color description");
    if (!project) return res.status(404).json({ msg: "Projet introuvable" });
    res.json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Mettre à jour un projet
exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ msg: "Projet introuvable" });
    
    // Only owner can update
    if (project.owner.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Seul le propriétaire peut modifier ce projet" });
    }

    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    res.json(updatedProject);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Supprimer un projet
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ msg: "Projet introuvable" });
    
    // Only owner can delete
    if (project.owner.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Seul le propriétaire peut supprimer ce projet" });
    }

    await Project.findByIdAndDelete(req.params.id);
    res.json({ msg: "Projet supprimé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};
