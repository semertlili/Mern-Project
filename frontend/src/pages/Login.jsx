import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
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
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      if (res.data.refreshToken) {
        localStorage.setItem("refreshToken", res.data.refreshToken);
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.msg || err?.response?.data?.errors?.[0]?.msg || "Erreur lors de la connexion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card form-auth fade-in">
      <form onSubmit={handleSubmit}>
        <h2>Connexion</h2>
        <p style={{ textAlign: "center", color: "var(--muted)", marginBottom: "24px" }}>
          Connectez-vous à votre compte ProjectFlow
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
          placeholder="Mot de passe"
          value={form.password}
          onChange={handleChange}
          required
          disabled={loading}
        />
        
        <button type="submit" disabled={loading}>
          {loading ? "Connexion..." : "Se connecter"}
        </button>

        <p style={{ textAlign: "center", color: "var(--muted)", fontSize: "14px", marginTop: "16px" }}>
          Pas encore de compte ?{" "}
          <Link to="/register" style={{ color: "var(--primary)", textDecoration: "none", fontWeight: "600" }}>
            S'inscrire
          </Link>
        </p>
      </form>
    </div>
  );
}
