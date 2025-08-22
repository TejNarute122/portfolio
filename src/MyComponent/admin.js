import React, { useState } from "react";
import "./admin.css";

const AdminLogin = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      
      if (data.success) {
        if (onLogin) onLogin();
        // No alert, directly open admin panel
      } else {
        setError(data.error || "Invalid username or password");
      }
    } catch {
      setError("Server error. Please try again.");
    }
    
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <h2 className="admin-title">Welcome, Tejas </h2>
      <div className="admin-field">
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />
      </div>
      <div className="admin-field">
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
      </div>
      {error && <div className="admin-error">{error}</div>}
      <button type="submit" className="admin-btn">Login</button>
    </form>
  );
};

export default AdminLogin;