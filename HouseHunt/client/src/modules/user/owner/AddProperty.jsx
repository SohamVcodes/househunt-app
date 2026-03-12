import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../../components/DashboardLayout";
import api from "../../../services/api";
import Toast from "../../common/Toast";

const ownerLinks = [
  { to: "/owner", label: "Dashboard", icon: "📊" },
  { to: "/owner/add-property", label: "Add Property", icon: "➕" },
  { to: "/owner/properties", label: "My Properties", icon: "🏠" },
  { to: "/owner/bookings", label: "Bookings", icon: "📋" },
];

const AMENITIES = ["WiFi", "Parking", "AC", "Gym", "Pool", "Security", "Power Backup", "Lift", "Furnished", "Semi-furnished"];

export default function AddProperty() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", description: "", location: "", rentAmount: "",
    propertyType: "apartment", bedrooms: 1, bathrooms: 1, area: "",
  });
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const toggleAmenity = (a) => setSelectedAmenities(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      selectedAmenities.forEach(a => fd.append("amenities", a));
      images.forEach(img => fd.append("images", img));
      const { data } = await api.post("/api/owner/add-property", fd, { headers: { "Content-Type": "multipart/form-data" } });
      if (data.success) {
        setToast({ message: "Property added successfully!", type: "success" });
        setTimeout(() => navigate("/owner/properties"), 1200);
      }
    } catch (err) {
      setToast({ message: err.response?.data?.message || "Failed to add property", type: "error" });
    } finally { setLoading(false); }
  };

  return (
    <DashboardLayout role="owner" links={ownerLinks}>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      <h2 style={{ fontFamily: "var(--font-heading)", marginBottom: 4 }}>Add New Property</h2>
      <p className="text-muted mb-4">List your property to attract renters</p>
      <div className="card-custom p-4" style={{ maxWidth: 800 }}>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12">
              <label className="form-label fw-semibold">Property Title *</label>
              <input className="form-control" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Spacious 2BHK Apartment in Mumbai" />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold">Location *</label>
              <input className="form-control" required value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="City, Area" />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold">Monthly Rent (₹) *</label>
              <input className="form-control" type="number" required value={form.rentAmount} onChange={e => setForm({ ...form, rentAmount: e.target.value })} placeholder="25000" />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Property Type *</label>
              <select className="form-select" value={form.propertyType} onChange={e => setForm({ ...form, propertyType: e.target.value })}>
                {["apartment","house","villa","studio","pg","office"].map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label fw-semibold">Bedrooms</label>
              <input className="form-control" type="number" min={0} value={form.bedrooms} onChange={e => setForm({ ...form, bedrooms: e.target.value })} />
            </div>
            <div className="col-md-2">
              <label className="form-label fw-semibold">Bathrooms</label>
              <input className="form-control" type="number" min={1} value={form.bathrooms} onChange={e => setForm({ ...form, bathrooms: e.target.value })} />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Area (sq ft)</label>
              <input className="form-control" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} placeholder="e.g. 950 sq ft" />
            </div>
            <div className="col-12">
              <label className="form-label fw-semibold">Description *</label>
              <textarea className="form-control" rows={3} required value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe the property..." />
            </div>
            <div className="col-12">
              <label className="form-label fw-semibold">Amenities</label>
              <div className="d-flex flex-wrap gap-2">
                {AMENITIES.map(a => (
                  <button key={a} type="button"
                    className={`btn btn-sm ${selectedAmenities.includes(a) ? "btn-dark" : "btn-outline-secondary"}`}
                    onClick={() => toggleAmenity(a)}>{a}</button>
                ))}
              </div>
            </div>
            <div className="col-12">
              <label className="form-label fw-semibold">Property Images (max 5)</label>
              <input className="form-control" type="file" accept="image/*" multiple onChange={e => setImages(Array.from(e.target.files).slice(0, 5))} />
              {images.length > 0 && (
                <div className="d-flex gap-2 mt-2 flex-wrap">
                  {images.map((img, i) => (
                    <img key={i} src={URL.createObjectURL(img)} alt="" style={{ width: 80, height: 60, objectFit: "cover", borderRadius: 6, border: "1px solid var(--border)" }} />
                  ))}
                </div>
              )}
            </div>
            <div className="col-12">
              <button type="submit" disabled={loading} className="btn btn-lg fw-bold px-5" style={{ background: "var(--primary)", color: "white" }}>
                {loading ? "Adding Property..." : "Add Property"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
