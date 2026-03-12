import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../../components/DashboardLayout";
import api from "../../../services/api";

const ownerLinks = [
  { to: "/owner", label: "Dashboard", icon: "📊" },
  { to: "/owner/add-property", label: "Add Property", icon: "➕" },
  { to: "/owner/properties", label: "My Properties", icon: "🏠" },
  { to: "/owner/bookings", label: "Bookings", icon: "📋" },
];

export default function OwnerHome() {
  const [stats, setStats] = useState({ properties: 0, bookings: 0, pending: 0, approved: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [pRes, bRes] = await Promise.all([
          api.get("/api/owner/properties"),
          api.get("/api/owner/bookings"),
        ]);
        const bookings = bRes.data.bookings || [];
        setStats({
          properties: pRes.data.properties?.length || 0,
          bookings: bookings.length,
          pending: bookings.filter(b => b.bookingStatus === "pending").length,
          approved: bookings.filter(b => b.bookingStatus === "approved").length,
        });
      } catch {}
    };
    fetchStats();
  }, []);

  const cards = [
    { label: "My Properties", value: stats.properties, icon: "🏠", color: "#0f766e", to: "/owner/properties" },
    { label: "Total Bookings", value: stats.bookings, icon: "📋", color: "#2563a8", to: "/owner/bookings" },
    { label: "Pending Requests", value: stats.pending, icon: "⏳", color: "#d97706", to: "/owner/bookings" },
    { label: "Approved", value: stats.approved, icon: "✅", color: "#16a34a", to: "/owner/bookings" },
  ];

  return (
    <DashboardLayout role="owner" links={ownerLinks}>
      <h2 style={{ fontFamily: "var(--font-heading)", marginBottom: 4 }}>Owner Dashboard</h2>
      <p className="text-muted mb-4">Manage your properties and booking requests</p>
      <div className="row g-3 mb-4">
        {cards.map(({ label, value, icon, color, to }) => (
          <div key={label} className="col-6 col-md-3">
            <Link to={to} style={{ textDecoration: "none" }}>
              <div className="stat-card" style={{ borderTop: `4px solid ${color}`, cursor: "pointer" }}>
                <div style={{ fontSize: "2rem", marginBottom: 8 }}>{icon}</div>
                <div style={{ fontSize: "2rem", fontWeight: 700, color, fontFamily: "var(--font-heading)" }}>{value}</div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{label}</div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <div className="card-custom p-4">
        <h5 style={{ fontFamily: "var(--font-heading)", marginBottom: 16 }}>Quick Actions</h5>
        <div className="d-flex gap-3 flex-wrap">
          <Link to="/owner/add-property" className="btn btn-lg fw-semibold" style={{ background: "var(--primary)", color: "white" }}>
            ➕ Add New Property
          </Link>
          <Link to="/owner/bookings" className="btn btn-lg btn-outline-secondary fw-semibold">
            📋 View Bookings
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
