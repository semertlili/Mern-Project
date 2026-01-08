import { useState, useEffect } from "react";
import API from "../services/api";
import CommentList from "./CommentList";

export default function TaskList({ projectId }) {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "medium"
  });
  const [loading, setLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/tasks/${projectId}`);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      await API.post("/tasks", { ...form, project: projectId });
      setForm({ title: "", description: "", status: "todo", priority: "medium" });
      setShowForm(false);
      fetchTasks();
    } catch (err) {
      alert(err?.response?.data?.msg || "Erreur lors de la création");
    }
  };

  const handleUpdateTask = async (taskId, updates) => {
    try {
      await API.put(`/tasks/${taskId}`, updates);
      fetchTasks();
    } catch (err) {
      alert(err?.response?.data?.msg || "Erreur lors de la mise à jour");
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm("Supprimer cette tâche ?")) return;
    try {
      await API.delete(`/tasks/${taskId}`);
      fetchTasks();
    } catch (err) {
      alert(err?.response?.data?.msg || "Erreur lors de la suppression");
    }
  };

  const handleGetSuggestions = async () => {
    try {
      const res = await API.get(`/ai/projects/${projectId}/task-suggestions`);
      setAiSuggestions(res.data.tasks || []);
    } catch (err) {
      if (err.response?.status === 503) {
        alert("Service IA non disponible");
      } else {
        alert("Erreur lors de la génération");
      }
    }
  };

  const useSuggestion = (suggestion) => {
    setForm({
      title: suggestion.title,
      description: suggestion.description || "",
      status: "todo",
      priority: suggestion.priority || "medium"
    });
    setShowForm(true);
    setAiSuggestions(null);
  };

  useEffect(() => {
    if (projectId) {
      fetchTasks();
    }
  }, [projectId]);

  const statusLabels = {
    todo: "À faire",
    "in-progress": "En cours",
    review: "En révision",
    done: "Terminé"
  };

  return (
    <div>
      <div className="flex-between mb-2">
        <h4 style={{ margin: 0 }}>Tâches ({tasks.length})</h4>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={handleGetSuggestions}
          >
            ✨ Suggestions IA
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "Annuler" : "+ Tâche"}
          </button>
        </div>
      </div>

      {aiSuggestions && (
        <div className="card mb-2" style={{ background: "rgba(59, 130, 246, 0.1)", borderColor: "var(--primary)" }}>
          <h5 style={{ marginBottom: "12px" }}>Suggestions IA:</h5>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {aiSuggestions.map((suggestion, idx) => (
              <div key={idx} className="flex-between" style={{ padding: "8px", background: "rgba(0,0,0,0.2)", borderRadius: "var(--radius-sm)" }}>
                <div>
                  <strong>{suggestion.title}</strong>
                  {suggestion.description && <p style={{ margin: 0, fontSize: "12px", color: "var(--muted)" }}>{suggestion.description}</p>}
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => useSuggestion(suggestion)}>
                  Utiliser
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {showForm && (
        <div className="card mb-2 fade-in">
          <form onSubmit={handleAddTask}>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input
                placeholder="Titre de la tâche"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
              <textarea
                placeholder="Description (optionnel)"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={2}
              />
              <div style={{ display: "flex", gap: "12px" }}>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  style={{ flex: 1 }}
                >
                  <option value="todo">À faire</option>
                  <option value="in-progress">En cours</option>
                  <option value="review">En révision</option>
                  <option value="done">Terminé</option>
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
              <button type="submit" className="btn btn-primary btn-sm">
                Ajouter
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading" style={{ padding: "20px" }}>
          <div className="spinner"></div>
        </div>
      ) : tasks.length === 0 ? (
        <div className="card text-center" style={{ padding: "20px", color: "var(--muted)" }}>
          Aucune tâche. Créez-en une pour commencer.
        </div>
      ) : (
        <div className="list-compact">
          {tasks.map((task) => (
            <div key={task._id} className="card">
              <div className="flex-between mb-2">
                <div style={{ flex: 1 }}>
                  <div className="flex-between">
                    <strong>{task.title}</strong>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <span className={`badge badge-${task.status === "done" ? "done" : task.status === "in-progress" ? "in-progress" : "todo"}`}>
                        {statusLabels[task.status] || task.status}
                      </span>
                      <span className={`priority-${task.priority}`} style={{ fontSize: "11px" }}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                  {task.description && (
                    <p style={{ margin: "8px 0 0 0", fontSize: "13px", color: "var(--muted)" }}>
                      {task.description}
                    </p>
                  )}
                </div>
              </div>
              
              <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                <select
                  value={task.status}
                  onChange={(e) => handleUpdateTask(task._id, { status: e.target.value })}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: "12px" }}
                >
                  <option value="todo">À faire</option>
                  <option value="in-progress">En cours</option>
                  <option value="review">En révision</option>
                  <option value="done">Terminé</option>
                </select>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteTask(task._id)}
                >
                  Supprimer
                </button>
              </div>

              <div style={{ marginTop: "12px", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                <CommentList taskId={task._id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
