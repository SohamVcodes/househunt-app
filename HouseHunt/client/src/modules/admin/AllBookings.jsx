import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import api from "../../services/api";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: "📊" },
  { to: "/admin/users", label: "All Users", icon: "👥" },
  { to: "/admin/properties", label: "Properties", icon: "🏠" },
  { to: "/admin/bookings", label: "Bookings", icon: "📋" },
];

export default function AllBookingsAdmin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/admin/bookings").then(r => { if (r.data.success) setBookings(r.data.bookings); }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout role="admin" links={adminLinks}>
      <h2 style={{ fontFamily: "var(--font-heading)", marginBottom: 4 }}>All Bookings</h2>
      <p className="text-muted mb-4">View all booking requests across the platform</p>
      {loading ? (
        <div className="d-flex justify-content-center py-5"><div className="spinner-custom"></div></div>
      ) : (
        <div className="card-custom">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead style={{ background: "#f1f5f9" }}>
                <tr><th>Property</th><th>Renter</th><th>Email</th><th>Phone</th><th>Status</th><th>Date</th></tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-4 text-muted">No bookings found</td></tr>
                ) : bookings.map(b => (
                  <tr key={b._id}>
                    <td className="fw-semibold">{b.propertyTitle}</td>
                    <td>{b.userName}</td>
                    <td>{b.email}</td>
                    <td>{b.phone}</td>
                    <td><span className={`badge-${b.bookingStatus}`}>{b.bookingStatus}</span></td>
                    <td style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{new Date(b.createdAt).toLocaleDateString()}</td>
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
