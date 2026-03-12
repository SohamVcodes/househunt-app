import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import api from "../../services/api";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: "📊" },
  { to: "/admin/users", label: "All Users", icon: "👥" },
  { to: "/admin/properties", label: "Properties", icon: "🏠" },
  { to: "/admin/bookings", label: "Bookings", icon: "📋" },
];

export default function AdminHome() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/api/admin/stats").then(r => setStats(r.data.stats)).catch(() => {});
  }, []);

  const statCards = stats ? [
    { label: "Total Renters", value: stats.totalUsers, icon: "👥", color: "#2563a8" },
    { label: "Total Owners", value: stats.totalOwners, icon: "🔑", color: "#0f766e" },
    { label: "Pending Approvals", value: stats.pendingOwners, icon: "⏳", color: "#d97706" },
    { label: "Total Properties", value: stats.totalProperties, icon: "🏠", color: "#7c3aed" },
    { label: "Available Properties", value: stats.availableProperties, icon: "✅", color: "#16a34a" },
    { label: "Total Bookings", value: stats.totalBookings, icon: "📋", color: "#dc2626" },
    { label: "Pending Bookings", value: stats.pendingBookings, icon: "🕐", color: "#d97706" },
  ] : [];

  return (
    <DashboardLayout role="admin" links={adminLinks}>
      <h2 style={{ fontFamily: "var(--font-heading)", marginBottom: 8 }}>Admin Dashboard</h2>
      <p className="text-muted mb-4">Overview of HouseHunt platform activity</p>
      {!stats ? (
        <div className="d-flex justify-content-center py-5"><div className="spinner-custom"></div></div>
      ) : (
        <div className="row g-3">
          {statCards.map(({ label, value, icon, color }) => (
            <div key={label} className="col-6 col-md-4 col-lg-3">
              <div className="stat-card animate-in" style={{ borderTop: `4px solid ${color}` }}>
                <div style={{ fontSize: "2rem", marginBottom: 8 }}>{icon}</div>
                <div style={{ fontSize: "2rem", fontWeight: 700, color, fontFamily: "var(--font-heading)" }}>{value}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{label}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
