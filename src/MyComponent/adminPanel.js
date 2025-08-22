import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminPanel = ({ onLogout }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showManageModal, setShowManageModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.toggle("modal-open", showManageModal);
  }, [showManageModal]);

  return (
    <div className="admin-Panel">
      {/* Settings Menu */}
      <div
        className="settings-container"
        onMouseEnter={() => setShowMenu(true)}
        onMouseLeave={() => setShowMenu(false)}
        style={{ position: "absolute", top: 24, right: 32, zIndex: 10 }}
      >
        <svg
          className="settings-icon"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#00eeff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ cursor: "pointer" }}
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09A1.65 1.65 0 0 0 11 3.09V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>

        {showMenu && (
          <div className="settings-menu">
            <button className="settings-menu-item" onClick={() => setShowManageModal(true)}>
              Manage Account
            </button>
            <button className="settings-menu-item" onClick={onLogout}>
              Logout
            </button>
          </div>
        )}
      </div>

      <div className="admin-cards-container horizontal-cards">
        <h2 className="admin-title" style={{ width: "100%", textAlign: "center" }}>Welcome Admin</h2>

        {/* Messages Card */}
        <div
          className="admin-card"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            cursor: "pointer"
          }}
          onClick={() => navigate("/messages")}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00eeff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span>Messages</span>
        </div>

        {/* Create Project Card */}
        <div
          className="admin-card"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            cursor: "pointer"
          }}
          onClick={() => navigate("/createProject")}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00eeff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
          <span>Project</span>
        </div>

        {/* Future Cards */}
        <div className="admin-card" style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            cursor: "pointer"
          }}
          onClick={() => navigate("/CreateCertificate")}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00eeff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M20 22v-7" />
  <path d="M16 22v-4" />
  <path d="M12 22V11" />
  <path d="M8 22v-7" />
  <path d="M4 22v-4" />
  <path d="M20 15a2 2 0 0 0-2-2h-1V5a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v8H6a2 2 0 0 0-2 2" />
</svg>
<span>Certificate</span>

          </div>
        <div className="admin-card" style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            cursor: "pointer"
          }}
          onClick={() => navigate("/CreateGallery")}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00eeff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M20 22v-7" />
  <path d="M16 22v-4" />
  <path d="M12 22V11" />
  <path d="M8 22v-7" />
  <path d="M4 22v-4" />
  <path d="M20 15a2 2 0 0 0-2-2h-1V5a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v8H6a2 2 0 0 0-2 2" />
</svg>
<span>Certificate</span>

          </div>
      </div>

      {/* Manage Password Modal */}
      {showManageModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Change Admin Password</h3>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const oldPass = e.target.oldPassword.value;
                const newPass = e.target.newPassword.value;
                const confirmPass = e.target.confirmPassword.value;

                if (newPass !== confirmPass) {
                  alert("New password and confirm password do not match.");
                  return;
                }

                try {
                  const res = await fetch("http://localhost:5000/api/admin/change-password", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ oldPassword: oldPass, newPassword: newPass }),
                  });
                  const data = await res.json();
                  if (data.success) {
                    alert("Password changed successfully!");
                    setShowManageModal(false);
                  } else {
                    alert(data.error || "Failed to change password.");
                  }
                } catch {
                  alert("Server error.");
                }
              }}
            >
              <input type="password" name="oldPassword" placeholder="Old Password" required />
              <input type="password" name="newPassword" placeholder="New Password" required />
              <input type="password" name="confirmPassword" placeholder="Confirm Password" required />
              <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                <button type="submit">Update</button>
                <button type="button" onClick={() => setShowManageModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
