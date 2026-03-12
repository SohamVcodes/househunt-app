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

export default function OwnerAllProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => { fetchProperties(); }, []);

  const fetchProperties = async () => {
    try {
      const { data } = await api.get("/api/owner/properties");
      if (data.success) setProperties(data.properties);
    } catch {} finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this property?")) return;
    try {
      const { data } = await api.delete(`/api/owner/delete-property/${id}`);
      if (data.success) { setToast({ message: "Property deleted", type: "success" }); fetchProperties(); }
    } catch (err) { setToast({ message: err.response?.data?.message || "Delete failed", type: "error" }); }
  };

  const handleEditSave = async () => {
    try {
      const { data } = await api.put(`/api/owner/update-property/${editing._id}`, editForm);
      if (data.success) { setToast({ message: "Property updated!", type: "success" }); setEditing(null); fetchProperties(); }
    } catch (err) { setToast({ message: err.response?.data?.message || "Update failed", type: "error" }); }
  };

  return (
    <DashboardLayout role="owner" links={ownerLinks}>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      <h2 style={{ fontFamily: "var(--font-heading)", marginBottom: 4 }}>My Properties</h2>
      <p className="text-muted mb-4">{properties.length} properties listed</p>

      {editing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div className="card-custom p-4" style={{ maxWidth: 500, width: "100%" }}>
            <h5 style={{ fontFamily: "var(--font-heading)", marginBottom: 16 }}>Edit Property</h5>
            <div className="mb-3"><label className="form-label fw-semibold">Title</label>
              <input className="form-control" value={editForm.title} onChange={e => setEditForm({ ...editForm, title: e.target.value })} /></div>
            <div className="mb-3"><label className="form-label fw-semibold">Location</label>
              <input className="form-control" value={editForm.location} onChange={e => setEditForm({ ...editForm, location: e.target.value })} /></div>
            <div className="mb-3"><label className="form-label fw-semibold">Rent (₹)</label>
              <input className="form-control" type="number" value={editForm.rentAmount} onChange={e => setEditForm({ ...editForm, rentAmount: e.target.value })} /></div>
            <div className="mb-3"><label className="form-label fw-semibold">Description</label>
              <textarea className="form-control" rows={3} value={editForm.description} onChange={e => setEditForm({ ...editForm, description: e.target.value })} /></div>
            <div className="d-flex gap-2">
              <button className="btn btn-success" onClick={handleEditSave}>Save Changes</button>
              <button className="btn btn-secondary" onClick={() => setEditing(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="d-flex justify-content-center py-5"><div className="spinner-custom"></div></div>
      ) : properties.length === 0 ? (
        <div className="text-center py-5">
          <div style={{ fontSize: "4rem" }}>🏘️</div>
          <h5 className="mt-3">No properties yet</h5>
          <a href="/owner/add-property" className="btn mt-2" style={{ background: "var(--primary)", color: "white" }}>Add Your First Property</a>
        </div>
      ) : (
        <div className="row g-4">
          {properties.map(p => {
            const img = p.images?.[0] || "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=200&fit=crop";
            return (
              <div key={p._id} className="col-md-6 col-lg-4">
                <div className="card-custom h-100">
                  <img src={img} alt={p.title} className="property-img" onError={e => e.target.src = "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=200&fit=crop"} />
                  <div style={{ padding: 16 }}>
                    <div className="d-flex justify-content-between mb-1">
                      <h6 style={{ fontFamily: "var(--font-heading)", margin: 0 }}>{p.title}</h6>
                      <span className={`badge-${p.status}`}>{p.status}</span>
                    </div>
                    <p className="text-muted mb-1" style={{ fontSize: "0.85rem" }}>📍 {p.location}</p>
                    <p style={{ fontWeight: 700, color: "var(--primary)", marginBottom: 12 }}>₹{p.rentAmount?.toLocaleString()}/mo</p>
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-primary" onClick={() => { setEditing(p); setEditForm({ title: p.title, location: p.location, rentAmount: p.rentAmount, description: p.description }); }}>Edit</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p._id)}>Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
