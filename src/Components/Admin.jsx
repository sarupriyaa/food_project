import React, { useState } from "react";
// import "./Admin.css";

const Admin = () => {
  const [active, setActive] = useState("dashboard");

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="admin-logo">Admin Panel</h2>

        <ul>
          <li
            className={active === "dashboard" ? "active" : ""}
            onClick={() => setActive("dashboard")}
          >
            Dashboard
          </li>

          <li
            className={active === "users" ? "active" : ""}
            onClick={() => setActive("users")}
          >
            Users
          </li>

          <li
            className={active === "recipes" ? "active" : ""}
            onClick={() => setActive("recipes")}
          >
            Recipes
          </li>

          <li
            className={active === "settings" ? "active" : ""}
            onClick={() => setActive("settings")}
          >
            Settings
          </li>

          <li>Logout</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {active === "dashboard" && <h1>📌 Dashboard Overview</h1>}
        {active === "users" && <h1>👤 Manage Users</h1>}
        {active === "recipes" && <h1>🍽 Manage Recipes</h1>}
        {active === "settings" && <h1>⚙ Settings</h1>}

        <p>Welcome to the admin area!</p>
      </main>
    </div>
  );
};

export default Admin;
