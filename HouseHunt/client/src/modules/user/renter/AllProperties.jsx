import React, { useState, useEffect } from "react";
import DashboardLayout from "../../../components/DashboardLayout";
import api from "../../../services/api";
import Toast from "../../common/Toast";

const renterLinks = [
  { to: "/renter", label: "Dashboard", icon: "🏠" },
  { to: "/renter/properties", label: "Browse Properties", icon: "🔍" },
];

export default function RenterAllProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [booking, setBooking] = useState(null);
  const [message, setMessage] = useState("");
  const [bookLoading, setBookLoading] = useState(false);
  const [search, setSearch] = useState({ location: "", propertyType: "", maxPrice: "" });

  useEffect(() => { fetchProperties(); }, []);

  const fetchProperties = async (filters = {}) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.location) params.append("location", filters.location);
      if (filters.propertyType) params.append("propertyType", filters.propertyType);
      if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
      const { data } = await api.get(`/api/user/properties?${params}`);
      if (data.success) setProperties(data.properties);
    } catch {} finally { setLoading(false); }
  };

  const handleBook = async () => {
    if (!booking) return;
    setBookLoading(true);
    try {
      const { data } = await api.post("/api/user/book-property", { propertyId: booking._id, message });
      if (data.success) {
        setToast({ message: "Booking request sent! Owner will review soon.", type: "success" });
        setBooking(null); setMessage("");
      }
    } catch (err) {
      setToast({ message: err.response?.data?.message || "Booking failed", type: "error" });
    } finally { setBookLoading(false); }
  };

  const handleSearch = (e) => { e.preventDefault(); fetchProperties(search); };

  return (
    <DashboardLayout role="renter" links={renterLinks}>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      {/* Booking Modal */}
      {booking && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div className="card-custom p-4" style={{ maxWidth: 480, width: "100%" }}>
            <h5 style={{ fontFamily: "var(--font-heading)", marginBottom: 4 }}>Request Booking</h5>
            <p className="text-muted mb-4">for <strong>{booking.title}</strong></p>
            <div style={{ background: "var(--bg)", borderRadius: 8, padding: 12, marginBottom: 16 }}>
              <div>📍 {booking.location}</div>
              <div>💰 ₹{booking.rentAmount?.toLocaleString()}/month</div>
              <div>👤 Owner: {booking.ownerName}</div>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Message to Owner (optional)</label>
              <textarea className="form-control" rows={3} value={message} onChange={e => setMessage(e.target.value)} placeholder="Tell the owner about yourself, move-in date, etc." />
            </div>
            <div className="d-flex gap-2">
              <button className="btn flex-fill fw-semibold" style={{ background: "var(--primary)", color: "white" }} onClick={handleBook} disabled={bookLoading}>
                {bookLoading ? "Sending..." : "Send Request"}
              </button>
              <button className="btn btn-secondary flex-fill" onClick={() => { setBooking(null); setMessage(""); }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <h2 style={{ fontFamily: "var(--font-heading)", marginBottom: 4 }}>Browse Properties</h2>
      <p className="text-muted mb-4">Find your perfect rental home</p>

      {/* Search */}
      <form onSubmit={handleSearch} className="card-custom p-3 mb-4">
        <div className="row g-2">
          <div className="col-md-4">
            <input className="form-control" placeholder="📍 Location" value={search.location} onChange={e => setSearch({ ...search, location: e.target.value })} />
          </div>
          <div className="col-md-3">
            <select className="form-select" value={search.propertyType} onChange={e => setSearch({ ...search, propertyType: e.target.value })}>
              <option value="">All Types</option>
              {["apartment","house","villa","studio","pg","office"].map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase()+t.slice(1)}</option>)}
            </select>
          </div>
          <div className="col-md-3">
            <input className="form-control" type="number" placeholder="Max Price (₹)" value={search.maxPrice} onChange={e => setSearch({ ...search, maxPrice: e.target.value })} />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn w-100" style={{ background: "var(--primary)", color: "white" }}>Search</button>
          </div>
        </div>
      </form>

      {loading ? (
        <div className="d-flex justify-content-center py-5"><div className="spinner-custom"></div></div>
      ) : properties.length === 0 ? (
        <div className="text-center py-5"><div style={{ fontSize: "4rem" }}>🔍</div><h5 className="mt-3 text-muted">No properties found</h5></div>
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
                    <p className="mb-2" style={{ fontSize: "0.85rem", color: "var(--text-muted)", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{p.description}</p>
                    <div className="d-flex gap-2 mb-2 text-muted" style={{ fontSize: "0.8rem" }}>
                      <span>🛏 {p.bedrooms}bed</span>
                      <span>🚿 {p.bathrooms}bath</span>
                      {p.area && <span>📐 {p.area}</span>}
                    </div>
                    {p.amenities?.length > 0 && (
                      <div className="d-flex flex-wrap gap-1 mb-3">
                        {p.amenities.slice(0, 3).map(a => <span key={a} style={{ background: "#f1f5f9", color: "#475569", padding: "1px 8px", borderRadius: 12, fontSize: "0.75rem" }}>{a}</span>)}
                        {p.amenities.length > 3 && <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>+{p.amenities.length - 3} more</span>}
                      </div>
                    )}
                    <div className="d-flex justify-content-between align-items-center">
                      <strong style={{ color: "var(--primary)", fontSize: "1.1rem" }}>₹{p.rentAmount?.toLocaleString()}<span style={{ fontSize: "0.8rem", fontWeight: 400 }}>/mo</span></strong>
                      <button
                        className="btn btn-sm fw-semibold"
                        style={{ background: p.status === "available" ? "var(--primary)" : "#9ca3af", color: "white" }}
                        disabled={p.status !== "available"}
                        onClick={() => setBooking(p)}
                      >
                        {p.status === "available" ? "Book Now" : "Not Available"}
                      </button>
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
