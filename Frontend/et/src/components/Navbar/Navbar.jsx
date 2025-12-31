import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* Left: App title (click → Home) */}
      <h2
        className="navbar-title"
        onClick={() => navigate("/home")}
      >
        Expense Tracker
      </h2>

      {/* Right: Navigation + Profile */}
      <div className="navbar-right">
        <button onClick={() => navigate("/home")}>Home</button>
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/add-transaction")}>
          Add Transaction
        </button>

        <span className="profile">👤 User</span>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
