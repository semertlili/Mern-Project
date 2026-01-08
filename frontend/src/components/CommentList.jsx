import { useState, useEffect } from "react";
import API from "../services/api";

export default function CommentList({ taskId }) {
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState("");

  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${taskId}`);
      setComments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    try {
      await API.post("/comments", { content, task: taskId });
      setContent("");
      fetchComments();
    } catch (err) {
      alert(err?.response?.data?.msg || "Erreur lors de l'ajout");
    }
  };

  const handleUpdateComment = async (commentId) => {
    try {
      await API.put(`/comments/${commentId}`, { content: editContent });
      setEditingId(null);
      setEditContent("");
      fetchComments();
    } catch (err) {
      alert(err?.response?.data?.msg || "Erreur lors de la mise à jour");
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Supprimer ce commentaire ?")) return;
    try {
      await API.delete(`/comments/${commentId}`);
      fetchComments();
    } catch (err) {
      alert(err?.response?.data?.msg || "Erreur lors de la suppression");
    }
  };

  useEffect(() => {
    if (taskId) {
      fetchComments();
    }
  }, [taskId]);

  return (
    <div style={{ marginTop: "12px" }}>
      <form onSubmit={handleAddComment} style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
        <input
          placeholder="Ajouter un commentaire..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ flex: 1, fontSize: "13px" }}
        />
        <button type="submit" className="btn btn-primary btn-sm">
          Envoyer
        </button>
      </form>

      {comments.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {comments.map((c) => (
            <div
              key={c._id}
              className="card"
                    style={{
                      padding: "12px",
                      background: "rgba(0,0,0,0.2)",
                      border: "1px solid rgba(255,255,255,0.1)"
                    }}
                  >
                    {editingId === c._id ? (
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <textarea
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          rows={2}
                          style={{ fontSize: "13px" }}
                  />
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleUpdateComment(c._id)}
                    >
                      Enregistrer
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setEditingId(null);
                        setEditContent("");
                      }}
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: "12px" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                        <div
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            background: "linear-gradient(135deg, var(--primary), var(--accent))",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "11px",
                            fontWeight: "600",
                            color: "white"
                          }}
                        >
                          {(c.author?.name || "U").charAt(0).toUpperCase()}
                        </div>
                        <span style={{ fontSize: "13px", fontWeight: "600" }}>
                          {c.author?.name || "Utilisateur"}
                        </span>
                        {c.edited && (
                          <span style={{ fontSize: "11px", color: "var(--muted)" }}>(modifié)</span>
                        )}
                      </div>
                      <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                        {c.content}
                      </p>
                      <span style={{ fontSize: "11px", color: "var(--muted)", marginTop: "4px", display: "block" }}>
                        {new Date(c.createdAt).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit"
                        })}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "4px" }}>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setEditingId(c._id);
                          setEditContent(c.content);
                        }}
                        style={{ fontSize: "11px", padding: "4px 8px" }}
                      >
                        Modifier
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteComment(c._id)}
                        style={{ fontSize: "11px", padding: "4px 8px" }}
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
