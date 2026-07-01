import { useTheme } from "../context/ThemeContext";

import "./Navbar.css";

export default function Navbar() {

  const { darkMode, toggleTheme } = useTheme();

  return (

    <div className="navbar">

      <h3>Fitness Tracker</h3>

      <button
        className="theme-btn"
        onClick={toggleTheme}
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>

    </div>

  );

}