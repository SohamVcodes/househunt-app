import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import Toast from "./Toast";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", role: "renter" });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/api/user/register", form);
      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setToast({ message: data.message, type: "success" });
        setTimeout(() => {
          if (data.user.role === "owner") navigate("/login");
          else navigate("/renter");
        }, 1500);
      }
    } catch (err) {
      setToast({ message: err.response?.data?.message || "Registration failed", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", padding: "40px 0" }}>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="text-center mb-4">
              <Link to="/" style={{ textDecoration: "none" }}>
                <h2 style={{ fontFamily: "var(--font-heading)", color: "var(--primary)", fontWeight: 700 }}>🏠 HouseHunt</h2>
              </Link>
              <p className="text-muted">Create your account</p>
            </div>
            <div className="card-custom p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input className="form-control" required value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })} placeholder="John Doe" />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input className="form-control" type="email" required value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Password</label>
                  <input className="form-control" type="password" required minLength={6} value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Minimum 6 characters" />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Phone</label>
                  <input className="form-control" required value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-semibold">I am a...</label>
                  <div className="d-flex gap-3">
                    {["renter", "owner"].map(r => (
                      <label key={r} className="d-flex align-items-center gap-2 cursor-pointer" style={{ cursor: "pointer" }}>
                        <input type="radio" name="role" value={r} checked={form.role === r} onChange={() => setForm({ ...form, role: r })} />
                        <span className="fw-semibold">{r === "renter" ? "🏠 Renter" : "🔑 Owner/Landlord"}</span>
                      </label>
                    ))}
                  </div>
                  {form.role === "owner" && (
                    <p className="text-warning mt-2 mb-0" style={{ fontSize: "0.85rem" }}>
                      ⚠️ Owner accounts require admin approval before login.
                    </p>
                  )}
                </div>
                <button className="btn w-100 fw-bold" style={{ background: "var(--primary)", color: "white" }}
                  type="submit" disabled={loading}>
                  {loading ? "Creating Account..." : "Create Account"}
                </button>
              </form>
              <p className="text-center mt-3 mb-0" style={{ fontSize: "0.9rem" }}>
                Already have an account? <Link to="/login" style={{ color: "var(--primary)" }}>Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
