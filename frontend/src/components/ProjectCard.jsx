import { useState } from "react";
import API from "../services/api";
import TaskList from "./TaskList";

export default function ProjectCard({ project, onDelete, onUpdate }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editForm, setEditForm] = useState({
    title: project.title,
    description: project.description || "",
    status: project.status || "planning",
    priority: project.priority || "medium"
  });

  const statusLabels = {
    planning: "Planification",
    "in-progress": "En cours",
    "on-hold": "En pause",
    completed: "Terminé",
    cancelled: "Annulé"
  };

  const priorityLabels = {
    low: "Faible",
    medium: "Moyenne",
    high: "Élevée",
    urgent: "Urgente"
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/projects/${project._id}`, editForm);
      setShowEdit(false);
      onUpdate();
    } catch (err) {
      alert(err?.response?.data?.msg || "Erreur lors de la mise à jour");
    }
  };

  const handleAnalyze = async () => {
    try {
      const res = await API.get(`/ai/projects/${project._id}/analyze`);
      alert(`Analyse:\n\n${res.data.summary}\n\nProgression: ${res.data.progress}%\n\nRecommandations:\n${res.data.recommendations?.join("\n") || "Aucune"}`);
    } catch (err) {
      if (err.response?.status === 503) {
        alert("Service IA non disponible");
      } else {
        alert("Erreur lors de l'analyse");
      }
    }
  };

  return (
    <div className="card fade-in">
      {!showEdit ? (
        <>
          <div className="flex-between mb-2">
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: 0, marginBottom: "8px", fontSize: "20px" }}>{project.title}</h3>
              {project.description && (
                <p style={{ margin: 0, color: "var(--muted)", fontSize: "14px", marginBottom: "12px" }}>
                  {project.description}
                </p>
              )}
            </div>
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
            <span className={`badge badge-${project.status === "in-progress" ? "in-progress" : project.status === "completed" ? "done" : "todo"}`}>
              {statusLabels[project.status] || project.status}
            </span>
            <span className={`priority-${project.priority}`} style={{ fontSize: "12px", fontWeight: "600" }}>
              {priorityLabels[project.priority] || project.priority}
            </span>
            {project.categories && project.categories.length > 0 && (
              <span style={{ fontSize: "12px", color: "var(--muted)" }}>
                {project.categories.length} catégorie(s)
              </span>
            )}
          </div>

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "Masquer" : "Voir"} les tâches
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setShowEdit(true)}
            >
              Modifier
            </button>
            <button
              className="btn btn-secondary btn-sm"
              onClick={handleAnalyze}
            >
              ✨ Analyser (IA)
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(project._id)}
            >
              Supprimer
            </button>
          </div>

          {isExpanded && (
            <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              <TaskList projectId={project._id} />
            </div>
          )}
        </>
      ) : (
        <form onSubmit={handleUpdate}>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <input
              value={editForm.title}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              required
            />
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              rows={3}
            />
            <div style={{ display: "flex", gap: "12px" }}>
              <select
                value={editForm.status}
                onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                style={{ flex: 1 }}
              >
                <option value="planning">Planification</option>
                <option value="in-progress">En cours</option>
                <option value="on-hold">En pause</option>
                <option value="completed">Terminé</option>
                <option value="cancelled">Annulé</option>
              </select>
              <select
                value={editForm.priority}
                onChange={(e) => setEditForm({ ...editForm, priority: e.target.value })}
                style={{ flex: 1 }}
              >
                <option value="low">Faible</option>
                <option value="medium">Moyenne</option>
                <option value="high">Élevée</option>
                <option value="urgent">Urgente</option>
              </select>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button type="submit" className="btn btn-primary btn-sm">
                Enregistrer
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setShowEdit(false);
                  setEditForm({
                    title: project.title,
                    description: project.description || "",
                    status: project.status || "planning",
                    priority: project.priority || "medium"
                  });
                }}
              >
                Annuler
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
