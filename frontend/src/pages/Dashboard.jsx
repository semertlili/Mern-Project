import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", status: "planning", priority: "medium" });
  const [aiLoading, setAiLoading] = useState(false);
  const navigate = useNavigate();

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await API.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.error("Error fetching projects:", err);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        navigate("/login");
      } else {
        // Afficher un message d'erreur à l'utilisateur
        alert(err?.response?.data?.msg || "Erreur lors du chargement des projets. Veuillez réessayer.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    try {
      await API.post("/projects", form);
      setForm({ title: "", description: "", status: "planning", priority: "medium" });
      setShowForm(false);
      fetchProjects();
    } catch (err) {
      alert(err?.response?.data?.msg || "Erreur lors de la création");
    }
  };

  const handleGenerateDescription = async () => {
    if (!form.title) {
      alert("Veuillez d'abord saisir un titre");
      return;
    }
    
    setAiLoading(true);
    try {
      const res = await API.post("/ai/generate-description", {
        title: form.title,
        context: form.description
      });
      setForm({ ...form, description: res.data.description });
    } catch (err) {
      console.error("AI generation error:", err);
      if (err.response?.status === 503) {
        alert("Service IA non disponible. Veuillez configurer GEMINI_API_KEY dans le backend.");
      }
    } finally {
      setAiLoading(false);
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce projet ?")) return;
    
    try {
      await API.delete(`/projects/${id}`);
      fetchProjects();
    } catch (err) {
      alert(err?.response?.data?.msg || "Erreur lors de la suppression");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="fade-in">
      <div className="flex-between mb-3">
        <div>
          <h2 style={{ marginBottom: "8px", fontSize: "32px", fontWeight: "700" }}>Mes Projets</h2>
          <p style={{ color: "var(--muted)" }}>Gérez tous vos projets en un seul endroit</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Annuler" : "+ Nouveau Projet"}
        </button>
      </div>

      {showForm && (
        <div className="card mb-3 fade-in">
          <h3 style={{ marginBottom: "16px" }}>Créer un nouveau projet</h3>
          <form onSubmit={handleAddProject}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <input
                placeholder="Titre du projet"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
              <div style={{ display: "flex", gap: "12px" }}>
                <textarea
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleGenerateDescription}
                  disabled={aiLoading || !form.title}
                  style={{ whiteSpace: "nowrap" }}
                >
                  {aiLoading ? "..." : "✨ IA"}
                </button>
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  style={{ flex: 1 }}
                >
                  <option value="planning">Planification</option>
                  <option value="in-progress">En cours</option>
                  <option value="on-hold">En pause</option>
                  <option value="completed">Terminé</option>
                  <option value="cancelled">Annulé</option>
                </select>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  style={{ flex: 1 }}
                >
                  <option value="low">Faible</option>
                  <option value="medium">Moyenne</option>
                  <option value="high">Élevée</option>
                  <option value="urgent">Urgente</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">
                Créer le projet
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      ) : projects.length === 0 ? (
        <div className="card text-center" style={{ padding: "60px" }}>
          <h3 style={{ marginBottom: "12px", color: "var(--muted)" }}>Aucun projet</h3>
          <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
            Créez votre premier projet pour commencer
          </p>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            Créer un projet
          </button>
        </div>
      ) : (
        <div className="grid grid-2">
          {projects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              onDelete={handleDeleteProject}
              onUpdate={fetchProjects}
            />
          ))}
        </div>
      )}
    </div>
  );
}
