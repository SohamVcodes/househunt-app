import React, { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import api from "../../services/api";
import Toast from "../common/Toast";

const adminLinks = [
  { to: "/admin", label: "Dashboard", icon: "📊" },
  { to: "/admin/users", label: "All Users", icon: "👥" },
  { to: "/admin/properties", label: "Properties", icon: "🏠" },
  { to: "/admin/bookings", label: "Bookings", icon: "📋" },
];

export default function AllUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get("/api/admin/users");
      if (data.success) setUsers(data.users);
    } catch {} finally { setLoading(false); }
  };

  const handleApprove = async (id, approve) => {
    try {
      const { data } = await api.put(`/api/admin/approve-owner/${id}`, { isApproved: approve });
      if (data.success) {
        setToast({ message: `Owner ${approve ? "approved" : "rejected"}`, type: approve ? "success" : "error" });
        fetchUsers();
      }
    } catch (err) {
      setToast({ message: err.response?.data?.message || "Action failed", type: "error" });
    }
  };

  const filtered = filter === "all" ? users : users.filter(u => u.role === filter);

  return (
    <DashboardLayout role="admin" links={adminLinks}>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 style={{ fontFamily: "var(--font-heading)", margin: 0 }}>All Users</h2>
          <p className="text-muted mb-0">Manage registered users and approve owners</p>
        </div>
        <div className="d-flex gap-2">
          {["all", "owner", "renter"].map(f => (
            <button key={f} className={`btn btn-sm ${filter === f ? "btn-dark" : "btn-outline-secondary"}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      {loading ? (
        <div className="d-flex justify-content-center py-5"><div className="spinner-custom"></div></div>
      ) : (
        <div className="card-custom">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead style={{ background: "#f1f5f9" }}>
                <tr>
                  <th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7} className="text-center text-muted py-4">No users found</td></tr>
                ) : filtered.map(u => (
                  <tr key={u._id}>
                    <td className="fw-semibold">{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td><span style={{ background: u.role === "owner" ? "#dcfce7" : "#dbeafe", color: u.role === "owner" ? "#15803d" : "#1d4ed8", padding: "2px 10px", borderRadius: 20, fontSize: "0.8rem", fontWeight: 600 }}>{u.role}</span></td>
                    <td>
                      {u.role === "owner" ? (
                        <span className={u.isApproved ? "badge-approved" : "badge-pending"}>{u.isApproved ? "Approved" : "Pending"}</span>
                      ) : <span className="badge-approved">Active</span>}
                    </td>
                    <td style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      {u.role === "owner" && (
                        <div className="d-flex gap-1">
                          {!u.isApproved && (
                            <button className="btn btn-sm btn-success" onClick={() => handleApprove(u._id, true)}>Approve</button>
                          )}
                          {u.isApproved && (
                            <button className="btn btn-sm btn-warning" onClick={() => handleApprove(u._id, false)}>Revoke</button>
                          )}
                        </div>
                      )}
                    </td>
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
