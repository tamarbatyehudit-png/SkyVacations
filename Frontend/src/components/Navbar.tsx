import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">✈ SkyVacations</Link>
      </div>

      <div className="navbar-links">
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {user && user.role === "user" && (
          <>
            <Link to="/vacations">Vacations</Link>
            <Link to="/ai">AI Recommendations</Link>
            <Link to="/mcp">Ask the Database</Link>
            <Link to="/about">About</Link>
          </>
        )}

        {user && user.role === "admin" && (
          <>
            <Link to="/vacations/add">Add Vacation</Link>
            <Link to="/reports">Reports</Link>
            <Link to="/about">About</Link>
          </>
        )}

        {user && (
          <>
            <span className="navbar-username">
              {user.first_name} {user.last_name}
            </span>
            <button className="navbar-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
