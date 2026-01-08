import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await API.post("/auth/register", form);
      localStorage.setItem("token", res.data.token);
      if (res.data.refreshToken) {
        localStorage.setItem("refreshToken", res.data.refreshToken);
      }
      navigate("/dashboard");
    } catch (err) {
      const errorMsg = err?.response?.data?.msg || 
                      err?.response?.data?.errors?.[0]?.msg || 
                      "Erreur lors de l'inscription";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card form-auth fade-in">
      <form onSubmit={handleSubmit}>
        <h2>Inscription</h2>
        <p style={{ textAlign: "center", color: "var(--muted)", marginBottom: "24px" }}>
          Créez votre compte ProjectFlow
        </p>
        
        {error && (
          <div style={{
            padding: "12px",
            background: "rgba(239, 68, 68, 0.1)",
            border: "1px solid rgba(239, 68, 68, 0.3)",
            borderRadius: "var(--radius-sm)",
            color: "var(--danger)",
            fontSize: "14px",
            marginBottom: "16px"
          }}>
            {error}
          </div>
        )}

        <input
          name="name"
          placeholder="Nom complet"
          value={form.name}
          onChange={handleChange}
          required
          disabled={loading}
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          disabled={loading}
        />
        <input
          name="password"
          type="password"
          placeholder="Mot de passe (min. 6 caractères)"
          value={form.password}
          onChange={handleChange}
          required
          minLength={6}
          disabled={loading}
        />
        
        <button type="submit" disabled={loading}>
          {loading ? "Création..." : "S'inscrire"}
        </button>

        <p style={{ textAlign: "center", color: "var(--muted)", fontSize: "14px", marginTop: "16px" }}>
          Déjà un compte ?{" "}
          <Link to="/login" style={{ color: "var(--primary)", textDecoration: "none", fontWeight: "600" }}>
            Se connecter
          </Link>
        </p>
      </form>
    </div>
  );
}
