import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Home() {
  const navigate = useNavigate();
  const user = (() => { try { return JSON.parse(localStorage.getItem("user")); } catch { return null; } })();
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState({ location: "", maxPrice: "", propertyType: "" });

  useEffect(() => { fetchProperties(); }, []);

  const fetchProperties = async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      if (filters.location) params.append("location", filters.location);
      if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
      if (filters.propertyType) params.append("propertyType", filters.propertyType);
      const { data } = await api.get(`/api/user/properties?${params}`);
      if (data.success) setProperties(data.properties);
    } catch {}
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProperties(search);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const goToDashboard = () => {
    if (user?.role === "admin") navigate("/admin");
    else if (user?.role === "owner") navigate("/owner");
    else navigate("/renter");
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg" style={{ background: "var(--primary)", boxShadow: "0 2px 12px rgba(0,0,0,0.15)" }}>
        <div className="container">
          <Link className="navbar-brand text-white fw-bold" to="/" style={{ fontFamily: "var(--font-heading)", fontSize: "1.6rem" }}>
            🏠 HouseHunt
          </Link>
          <div className="d-flex gap-2 align-items-center">
            {user ? (
              <>
                <button className="btn btn-outline-light btn-sm" onClick={goToDashboard}>Dashboard</button>
                <button className="btn btn-warning btn-sm" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light btn-sm" to="/login">Login</Link>
                <Link className="btn btn-warning btn-sm" to="/register">Register</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="hero-section">
        <div className="container text-center">
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "3.5rem", fontWeight: 700, marginBottom: 16 }}>
            Find Your Perfect <span style={{ color: "var(--accent-light)" }}>Home</span>
          </h1>
          <p style={{ fontSize: "1.2rem", opacity: 0.85, maxWidth: 600, margin: "0 auto 40px" }}>
            Browse thousands of rental properties. Connect directly with owners. Move in stress-free.
          </p>
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="d-flex flex-wrap gap-2 justify-content-center">
            <input
              className="form-control"
              style={{ maxWidth: 220 }}
              placeholder="📍 Location..."
              value={search.location}
              onChange={e => setSearch({ ...search, location: e.target.value })}
            />
            <select
              className="form-select"
              style={{ maxWidth: 180 }}
              value={search.propertyType}
              onChange={e => setSearch({ ...search, propertyType: e.target.value })}
            >
              <option value="">All Types</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="studio">Studio</option>
              <option value="pg">PG</option>
              <option value="office">Office</option>
            </select>
            <input
              className="form-control"
              style={{ maxWidth: 160 }}
              placeholder="Max Price (₹)"
              type="number"
              value={search.maxPrice}
              onChange={e => setSearch({ ...search, maxPrice: e.target.value })}
            />
            <button className="btn btn-warning fw-bold px-4" type="submit">Search</button>
          </form>
        </div>
      </div>

      {/* Stats Bar */}
      <div style={{ background: "var(--primary-light)", color: "white", padding: "16px 0" }}>
        <div className="container d-flex justify-content-center gap-5 flex-wrap text-center">
          <div><strong style={{ fontSize: "1.5rem" }}>{properties.length}+</strong><br /><small>Available Properties</small></div>
          <div><strong style={{ fontSize: "1.5rem" }}>500+</strong><br /><small>Happy Renters</small></div>
          <div><strong style={{ fontSize: "1.5rem" }}>100+</strong><br /><small>Verified Owners</small></div>
        </div>
      </div>

      {/* Properties */}
      <div className="container py-5">
        <h2 style={{ fontFamily: "var(--font-heading)", marginBottom: 8 }}>Featured Properties</h2>
        <p className="text-muted mb-4">Explore our latest rental listings</p>
        {properties.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: "4rem" }}>🏘️</div>
            <h5 className="mt-3 text-muted">No properties found</h5>
            <p className="text-muted">Try adjusting your search filters</p>
          </div>
        ) : (
          <div className="row g-4">
            {properties.map(p => (
              <div key={p._id} className="col-md-4 col-sm-6">
                <PropertyCard property={p} user={user} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CTA */}
      {!user && (
        <div style={{ background: "var(--primary)", color: "white", padding: "60px 0", textAlign: "center" }}>
          <div className="container">
            <h2 style={{ fontFamily: "var(--font-heading)", marginBottom: 16 }}>Ready to Find Your Home?</h2>
            <p style={{ opacity: 0.85, marginBottom: 24 }}>Join thousands of happy renters today</p>
            <Link to="/register" className="btn btn-warning btn-lg fw-bold px-5">Get Started Free</Link>
          </div>
        </div>
      )}

      <footer style={{ background: "#111827", color: "rgba(255,255,255,0.6)", padding: "20px 0", textAlign: "center" }}>
        <p>© 2024 HouseHunt. All rights reserved.</p>
      </footer>
    </div>
  );
}

function PropertyCard({ property, user }) {
  const navigate = useNavigate();
  const imgSrc = property.images?.[0]
    ? (property.images[0].startsWith("http") ? property.images[0] : property.images[0])
    : "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop";

  const handleBook = () => {
    if (!user) { navigate("/login"); return; }
    if (user.role !== "renter") return;
    navigate("/renter/properties");
  };

  return (
    <div className="card-custom h-100">
      <img src={imgSrc} alt={property.title} className="property-img" onError={e => e.target.src = "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop"} />
      <div style={{ padding: "16px" }}>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h6 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, margin: 0 }}>{property.title}</h6>
          <span className={`badge-${property.status}`}>{property.status}</span>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: 8 }}>📍 {property.location}</p>
        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: 10, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{property.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <strong style={{ color: "var(--primary)", fontSize: "1.1rem" }}>₹{property.rentAmount?.toLocaleString()}/mo</strong>
          <span style={{ background: "#e0e7ff", color: "#3730a3", padding: "2px 10px", borderRadius: 20, fontSize: "0.78rem" }}>{property.propertyType}</span>
        </div>
        <div className="d-flex gap-2 mt-2 text-muted" style={{ fontSize: "0.8rem" }}>
          <span>🛏 {property.bedrooms} bed</span>
          <span>🚿 {property.bathrooms} bath</span>
          {property.area && <span>📐 {property.area}</span>}
        </div>
        {user?.role === "renter" && property.status === "available" && (
          <button className="btn btn-sm w-100 mt-3" style={{ background: "var(--primary)", color: "white" }} onClick={handleBook}>
            Book Now
          </button>
        )}
        {!user && (
          <button className="btn btn-sm w-100 mt-3" style={{ background: "var(--accent)", color: "white" }} onClick={() => navigate("/login")}>
            Login to Book
          </button>
        )}
      </div>
    </div>
  );
}
