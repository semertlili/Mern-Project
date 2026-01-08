const Comment = require("../models/Comment");

// 🔹 Ajouter un commentaire
exports.createComment = async (req, res) => {
  try {
    const comment = new Comment({ ...req.body, author: req.user.id });
    await comment.save();
    res.json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
};

// 🔹 Obtenir les commentaires d'une tâche
exports.getCommentsByTask = async (req, res) => {
  try {
    const comments = await Comment.find({ task: req.params.taskId })
      .populate("author", "name email")
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Update Comment
exports.updateComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ msg: "Commentaire introuvable" });
    
    // Only author can update
    if (comment.author.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Non autorisé" });
    }

    comment.content = req.body.content;
    comment.edited = true;
    await comment.save();
    
    res.json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};

// 🔹 Supprimer un commentaire
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ msg: "Commentaire introuvable" });
    
    // Only author can delete
    if (comment.author.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Non autorisé" });
    }

    await Comment.findByIdAndDelete(req.params.id);
    res.json({ msg: "Commentaire supprimé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Erreur serveur", error: err.message });
  }
};
