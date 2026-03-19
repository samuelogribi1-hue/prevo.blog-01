// Sidebar.jsx
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.jpg";

function Sidebar({ currentUser, logout }) {
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Explore", path: "/explore", icon: "🔍" },
    { name: "Profile", path: "/profile", icon: "📝" },
  ];

  return (
    <div className="sidebar">
      <img src={logo} alt="Prevo.Blog Logo" className="logo" />
      <h2>Prevo.Blog</h2>
      <p>👤 {currentUser.username}</p>

      <nav>
        {menuItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-item ${
              location.pathname === item.path ? "active" : ""
            }`}
          >
            <span className="indicator"></span>
            <span className="icon">{item.icon}</span> {item.name}
          </Link>
        ))}

        <button onClick={logout} className="logout-btn">
          🚪 Logout
        </button>
      </nav>
    </div>
  );
}

export default Sidebar;