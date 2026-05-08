// pages/Settings.jsx

import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => {
    document.body.classList.toggle("dark");
    setDarkMode(!darkMode);
  };

  return (
    <div>
      <h1 className="title">Settings</h1>

      <button className="toggle-btn" onClick={toggleMode}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}