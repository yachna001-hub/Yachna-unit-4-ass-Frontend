// App.jsx

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Settings from "./pages/Settings";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="app">
        
        {/* Sidebar */}
        <div className="sidebar">
          <h2 className="logo">EduDash</h2>

          <nav>
            <Link to="/">Dashboard</Link>
            <Link to="/students">Students</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/settings">Settings</Link>
          </nav>
        </div>

        {/* Main Content */}
        <div className="main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}