import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import api from "../../services/api";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: "📊" },
  { to: "/admin/users", label: "All Users", icon: "👥" },
  { to: "/admin/properties", label: "Properties", icon: "🏠" },
  { to: "/admin/bookings", label: "Bookings", icon: "📋" },
];

export default function AllProperty() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/admin/properties").then(r => { if (r.data.success) setProperties(r.data.properties); }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout role="admin" links={adminLinks}>
      <h2 style={{ fontFamily: "var(--font-heading)", marginBottom: 4 }}>All Properties</h2>
      <p className="text-muted mb-4">View all listed properties on the platform</p>
      {loading ? (
        <div className="d-flex justify-content-center py-5"><div className="spinner-custom"></div></div>
      ) : (
        <div className="card-custom">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead style={{ background: "#f1f5f9" }}>
                <tr><th>Title</th><th>Owner</th><th>Location</th><th>Type</th><th>Rent</th><th>Status</th><th>Listed</th></tr>
              </thead>
              <tbody>
                {properties.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-4 text-muted">No properties found</td></tr>
                ) : properties.map(p => (
                  <tr key={p._id}>
                    <td className="fw-semibold">{p.title}</td>
                    <td>{p.ownerName || p.ownerId?.name}</td>
                    <td>📍 {p.location}</td>
                    <td><span style={{ background: "#e0e7ff", color: "#3730a3", padding: "2px 8px", borderRadius: 20, fontSize: "0.8rem" }}>{p.propertyType}</span></td>
                    <td className="fw-semibold" style={{ color: "var(--primary)" }}>₹{p.rentAmount?.toLocaleString()}</td>
                    <td><span className={`badge-${p.status}`}>{p.status}</span></td>
                    <td style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{new Date(p.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
