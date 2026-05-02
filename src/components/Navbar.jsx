import { logout } from "../utils/auth";
import "../styles/global.css";


export default function Navbar() {
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      logout(); // This clears localStorage.getItem("token")
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">CRUD System</div>
      <div className="nav-actions">
        <button className="logout-btn" onClick={handleLogout}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </div>
    </nav>
  );
}