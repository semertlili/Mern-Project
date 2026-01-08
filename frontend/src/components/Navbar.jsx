import { useNavigate, useLocation } from "react-router-dom";
import API from "../services/api";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = !!localStorage.getItem("token");

  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      navigate("/login");
    }
  };

  if (!isAuthenticated) {
    return (
      <nav className="app-nav">
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <h1>ProjectFlow</h1>
          <div style={{ color: "var(--muted)", fontSize: "13px" }}>Gestion de projets intelligente</div>
        </div>
        <div className="nav-links">
          {location.pathname === "/login" ? (
            <button className="btn btn-secondary" onClick={() => navigate("/register")}>
              S'inscrire
            </button>
          ) : (
            <button className="btn btn-secondary" onClick={() => navigate("/login")}>
              Se connecter
            </button>
          )}
        </div>
      </nav>
    );
  }

  const handleDashboardClick = () => {
    navigate("/dashboard", { replace: false });
  };

  return (
    <nav className="app-nav">
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <h1 onClick={handleDashboardClick} style={{ cursor: "pointer" }}>ProjectFlow</h1>
        <div style={{ color: "var(--muted)", fontSize: "13px" }}>Gestion de projets intelligente</div>
      </div>
      <div className="nav-links">
        <button className="btn btn-secondary btn-sm" onClick={handleDashboardClick}>
          Dashboard
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate("/profile")}>
          Profil
        </button>
        <button className="btn btn-danger btn-sm" onClick={handleLogout}>
          Déconnexion
        </button>
      </div>
    </nav>
  );
}
