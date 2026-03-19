import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Sidebar from "./components/SideBar";
import TopNav from "./components/TopNav"; // <-- added
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Profile from "./pages/Profile";
import Auth from "./pages/Auth";

import "./styles/main.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user) setCurrentUser(user);
  }, []);

  const logout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <Auth setCurrentUser={setCurrentUser} />;
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <Router>
        {/* Mobile Top Navigation */}
        <TopNav currentUser={currentUser} logout={logout} />

        <div className="app">
          {/* Desktop Sidebar */}
          <Sidebar currentUser={currentUser} logout={logout} />

          {/* Main Feed / Pages */}
          <div className="main">
            <button
              className="dark-toggle"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
            </button>

            <Routes>
              <Route path="/" element={<Home currentUser={currentUser} />} />
              <Route path="/explore" element={<Explore currentUser={currentUser} />} />
              <Route path="/profile" element={<Profile currentUser={currentUser} />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;