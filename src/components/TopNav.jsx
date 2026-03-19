// TopNav.jsx
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.jpg";

function TopNav({ currentUser, logout }) {
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Explore", path: "/explore", icon: "🔍" },
    { name: "Profile", path: "/profile", icon: "📝" },
  ];

  return (
    <div className="top-nav">
      <img src={logo} alt="Logo" className="logo" />
      {menuItems.map(item => (
        <Link
          key={item.path}
          to={item.path}
          className={`top-nav-item ${
            location.pathname === item.path ? "active" : ""
          }`}
        >
          {item.icon}
        </Link>
      ))}
      <button onClick={logout} className="logout-btn">
        🚪
      </button>
    </div>
  );
}

export default TopNav;