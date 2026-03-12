import React, { useState, useEffect } from "react";
import DashboardLayout from "../../../components/DashboardLayout";
import api from "../../../services/api";
import Toast from "../../common/Toast";

const ownerLinks = [
  { to: "/owner", label: "Dashboard", icon: "📊" },
  { to: "/owner/add-property", label: "Add Property", icon: "➕" },
  { to: "/owner/properties", label: "My Properties", icon: "🏠" },
  { to: "/owner/bookings", label: "Bookings", icon: "📋" },
];

export default function OwnerAllBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get("/api/owner/bookings");
      if (data.success) setBookings(data.bookings);
    } catch {} finally { setLoading(false); }
  };

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.put(`/api/owner/update-booking-status/${id}`, { bookingStatus: status });
      if (data.success) { setToast({ message: `Booking ${status}!`, type: status === "approved" ? "success" : "error" }); fetchBookings(); }
    } catch (err) { setToast({ message: err.response?.data?.message || "Action failed", type: "error" }); }
  };

  const filtered = filter === "all" ? bookings : bookings.filter(b => b.bookingStatus === filter);

  return (
    <DashboardLayout role="owner" links={ownerLinks}>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 style={{ fontFamily: "var(--font-heading)", margin: 0 }}>Booking Requests</h2>
          <p className="text-muted mb-0">Manage incoming rental requests</p>
        </div>
        <div className="d-flex gap-2">
          {["all", "pending", "approved", "rejected"].map(f => (
            <button key={f} className={`btn btn-sm ${filter === f ? "btn-dark" : "btn-outline-secondary"}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      {loading ? (
        <div className="d-flex justify-content-center py-5"><div className="spinner-custom"></div></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-5"><div style={{ fontSize: "4rem" }}>📭</div><h5 className="mt-3 text-muted">No bookings found</h5></div>
      ) : (
        <div className="row g-3">
          {filtered.map(b => (
            <div key={b._id} className="col-md-6">
              <div className="card-custom p-4">
                <div className="d-flex justify-content-between mb-3">
                  <div>
                    <h6 style={{ fontFamily: "var(--font-heading)", margin: 0 }}>{b.propertyTitle}</h6>
                    <p className="text-muted mb-0" style={{ fontSize: "0.85rem" }}>{new Date(b.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`badge-${b.bookingStatus}`}>{b.bookingStatus}</span>
                </div>
                <div className="mb-3" style={{ background: "var(--bg)", borderRadius: 8, padding: 12 }}>
                  <div className="d-flex gap-2 mb-1"><strong>👤</strong><span>{b.userName}</span></div>
                  <div className="d-flex gap-2 mb-1"><strong>✉️</strong><span>{b.email}</span></div>
                  <div className="d-flex gap-2"><strong>📞</strong><span>{b.phone}</span></div>
                  {b.message && <div className="mt-2 pt-2" style={{ borderTop: "1px solid var(--border)" }}><strong>Message:</strong> {b.message}</div>}
                </div>
                {b.bookingStatus === "pending" && (
                  <div className="d-flex gap-2">
                    <button className="btn btn-success flex-fill" onClick={() => updateStatus(b._id, "approved")}>✓ Approve</button>
                    <button className="btn btn-danger flex-fill" onClick={() => updateStatus(b._id, "rejected")}>✕ Reject</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
