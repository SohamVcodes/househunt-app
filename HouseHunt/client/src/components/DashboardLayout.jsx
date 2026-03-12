import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function DashboardLayout({ children, role, links }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = (() => { try { return JSON.parse(localStorage.getItem("user")); } catch { return null; } })();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const roleColors = { admin: "#7c3aed", owner: "#0f766e", renter: "#1a3c5e" };
  const color = roleColors[role] || "var(--primary)";

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? 260 : 0,
        background: color,
        transition: "width 0.3s",
        overflow: "hidden",
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
      }}
        className="d-md-none"
      >
        <SidebarContent links={links} location={location} user={user} handleLogout={handleLogout} color={color} />
      </div>

      {/* Sidebar Desktop */}
      <div style={{ width: 240, background: color, flexShrink: 0 }} className="d-none d-md-flex flex-column">
        <SidebarContent links={links} location={location} user={user} handleLogout={handleLogout} color={color} />
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
        {/* Top bar */}
        <div style={{ background: "white", padding: "14px 24px", boxShadow: "0 1px 8px rgba(0,0,0,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button className="d-md-none btn btn-sm btn-outline-secondary" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          <div>
            <span style={{ fontWeight: 600, color: "var(--text)" }}>Welcome back, </span>
            <span style={{ color, fontWeight: 700 }}>{user?.name}</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span style={{ background: color + "22", color, padding: "4px 12px", borderRadius: 20, fontSize: "0.8rem", fontWeight: 600 }}>
              {role?.toUpperCase()}
            </span>
            <Link to="/" style={{ color: "var(--text-muted)", fontSize: "0.85rem", textDecoration: "none" }}>🏠 Home</Link>
          </div>
        </div>
        <div style={{ flex: 1, padding: "28px", background: "var(--bg)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

function SidebarContent({ links, location, user, handleLogout, color }) {
  return (
    <>
      <div style={{ padding: "24px 20px", borderBottom: "1px solid rgba(255,255,255,0.15)" }}>
        <h5 style={{ color: "white", fontFamily: "var(--font-heading)", margin: 0, fontWeight: 700 }}>🏠 HouseHunt</h5>
        <p style={{ color: "rgba(255,255,255,0.6)", margin: "4px 0 0", fontSize: "0.8rem" }}>{user?.email}</p>
      </div>
      <nav style={{ flex: 1, padding: "12px 0" }}>
        {links.map(({ to, label, icon }) => (
          <Link
            key={to}
            to={to}
            className="sidebar-link"
            style={location.pathname === to ? { background: "rgba(255,255,255,0.2)", color: "white" } : {}}
          >
            <span>{icon}</span> {label}
          </Link>
        ))}
      </nav>
      <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
        <button onClick={handleLogout} style={{ background: "rgba(255,255,255,0.15)", color: "white", border: "none", padding: "10px 16px", borderRadius: 8, width: "100%", cursor: "pointer", fontWeight: 600 }}>
          Logout
        </button>
      </div>
    </>
  );
}
