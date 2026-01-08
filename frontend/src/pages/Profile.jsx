import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    bio: "",
    phone: "",
    location: "",
    skills: [],
    website: ""
  });
  const [newSkill, setNewSkill] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
    fetchRecommendations();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/profile/me");
      setProfile(res.data);
      setForm({
        bio: res.data.bio || "",
        phone: res.data.phone || "",
        location: res.data.location || "",
        skills: res.data.skills || [],
        website: res.data.website || ""
      });
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const res = await API.get("/ai/recommendations");
      setRecommendations(res.data.recommendations || []);
    } catch (err) {
      console.error("Could not fetch recommendations:", err);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await API.put("/profile/me", form);
      setProfile(res.data);
      alert("Profil mis à jour avec succès !");
    } catch (err) {
      alert(err?.response?.data?.msg || "Erreur lors de la sauvegarde");
    } finally {
      setSaving(false);
    }
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !form.skills.includes(newSkill.trim())) {
      setForm({ ...form, skills: [...form.skills, newSkill.trim()] });
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skill) => {
    setForm({ ...form, skills: form.skills.filter(s => s !== skill) });
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <h2 style={{ marginBottom: "24px", fontSize: "32px", fontWeight: "700" }}>Mon Profil</h2>

      <div className="grid grid-2">
        <div className="card">
          <h3 style={{ marginBottom: "20px" }}>Informations personnelles</h3>
          <form onSubmit={handleSave}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>
                  Bio
                </label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={4}
                  placeholder="Parlez-nous de vous..."
                  maxLength={500}
                />
                <span style={{ fontSize: "12px", color: "var(--muted)", marginTop: "4px", display: "block" }}>
                  {form.bio.length}/500
                </span>
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>
                  Téléphone
                </label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+33 6 12 34 56 78"
                />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>
                  Localisation
                </label>
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Ville, Pays"
                />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>
                  Site web
                </label>
                <input
                  type="url"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  placeholder="https://example.com"
                />
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: "500" }}>
                  Compétences
                </label>
                <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
                  <input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), handleAddSkill())}
                    placeholder="Ajouter une compétence"
                    style={{ flex: 1 }}
                  />
                  <button type="button" className="btn btn-secondary" onClick={handleAddSkill}>
                    Ajouter
                  </button>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {form.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: "6px 12px",
                        background: "rgba(59, 130, 246, 0.2)",
                        border: "1px solid rgba(59, 130, 246, 0.3)",
                        borderRadius: "20px",
                        fontSize: "13px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px"
                      }}
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        style={{
                          background: "none",
                          border: "none",
                          color: "var(--danger)",
                          cursor: "pointer",
                          fontSize: "16px",
                          padding: "0",
                          width: "20px",
                          height: "20px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </form>
        </div>

        <div>
          {recommendations.length > 0 && (
            <div className="card mb-3">
              <h3 style={{ marginBottom: "16px" }}>✨ Recommandations IA</h3>
              <ul style={{ listStyle: "none", padding: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                {recommendations.map((rec, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: "12px",
                      background: "rgba(59, 130, 246, 0.1)",
                      border: "1px solid rgba(59, 130, 246, 0.2)",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "14px"
                    }}
                  >
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="card">
            <h3 style={{ marginBottom: "16px" }}>Statistiques</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ padding: "12px", background: "rgba(0,0,0,0.2)", borderRadius: "var(--radius-sm)" }}>
                <div style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "4px" }}>Email</div>
                <div style={{ fontWeight: "600" }}>{user?.email || profile?.user?.email || "N/A"}</div>
              </div>
              <div style={{ padding: "12px", background: "rgba(0,0,0,0.2)", borderRadius: "var(--radius-sm)" }}>
                <div style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "4px" }}>Membre depuis</div>
                <div style={{ fontWeight: "600" }}>
                  {profile?.createdAt
                    ? new Date(profile.createdAt).toLocaleDateString("fr-FR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric"
                      })
                    : "N/A"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

