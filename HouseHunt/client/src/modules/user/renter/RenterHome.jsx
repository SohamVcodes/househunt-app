import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../../components/DashboardLayout";
import api from "../../../services/api";

const renterLinks = [
  { to: "/renter", label: "Dashboard", icon: "🏠" },
  { to: "/renter/properties", label: "Browse Properties", icon: "🔍" },
];

export default function RenterHome() {
  const [myBookings, setMyBookings] = useState([]);

  useEffect(() => {
    api.get("/api/user/my-bookings").then(r => { if (r.data.success) setMyBookings(r.data.bookings); }).catch(() => {});
  }, []);

  const pending = myBookings.filter(b => b.bookingStatus === "pending").length;
  const approved = myBookings.filter(b => b.bookingStatus === "approved").length;

  return (
    <DashboardLayout role="renter" links={renterLinks}>
      <h2 style={{ fontFamily: "var(--font-heading)", marginBottom: 4 }}>Renter Dashboard</h2>
      <p className="text-muted mb-4">Find and book your perfect home</p>
      <div className="row g-3 mb-4">
        {[
          { label: "Total Requests", value: myBookings.length, icon: "📋", color: "#2563a8" },
          { label: "Pending", value: pending, icon: "⏳", color: "#d97706" },
          { label: "Approved", value: approved, icon: "✅", color: "#16a34a" },
        ].map(({ label, value, icon, color }) => (
          <div key={label} className="col-4">
            <div className="stat-card" style={{ borderTop: `4px solid ${color}` }}>
              <div style={{ fontSize: "2rem" }}>{icon}</div>
              <div style={{ fontSize: "2rem", fontWeight: 700, color, fontFamily: "var(--font-heading)" }}>{value}</div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card-custom p-4 mb-4">
        <h5 style={{ fontFamily: "var(--font-heading)", marginBottom: 16 }}>My Recent Bookings</h5>
        {myBookings.length === 0 ? (
          <div className="text-center py-3">
            <p className="text-muted mb-3">No bookings yet. Start exploring!</p>
            <Link to="/renter/properties" className="btn" style={{ background: "var(--primary)", color: "white" }}>Browse Properties</Link>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table mb-0">
              <thead><tr><th>Property</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {myBookings.slice(0, 5).map(b => (
                  <tr key={b._id}>
                    <td className="fw-semibold">{b.propertyTitle}</td>
                    <td style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{new Date(b.createdAt).toLocaleDateString()}</td>
                    <td><span className={`badge-${b.bookingStatus}`}>{b.bookingStatus}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
