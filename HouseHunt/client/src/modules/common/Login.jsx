import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import Toast from "./Toast";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/api/user/login", form);
      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setToast({ message: "Login successful!", type: "success" });
        setTimeout(() => {
          const role = data.user.role;
          if (role === "admin") navigate("/admin");
          else if (role === "owner") navigate("/owner");
          else navigate("/renter");
        }, 800);
      }
    } catch (err) {
      setToast({ message: err.response?.data?.message || "Login failed", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    const creds = {
      admin: { email: "admin@househunt.com", password: "admin123" },
      owner: { email: "owner@househunt.com", password: "owner123" },
      renter: { email: "renter@househunt.com", password: "renter123" },
    };
    setForm(creds[role]);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center" }}>
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="text-center mb-4">
              <Link to="/" style={{ textDecoration: "none" }}>
                <h2 style={{ fontFamily: "var(--font-heading)", color: "var(--primary)", fontWeight: 700 }}>🏠 HouseHunt</h2>
              </Link>
              <p className="text-muted">Sign in to your account</p>
            </div>
            <div className="card-custom p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input className="form-control" type="email" required value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-semibold">Password</label>
                  <input className="form-control" type="password" required value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
                </div>
                <button className="btn w-100 fw-bold" style={{ background: "var(--primary)", color: "white" }}
                  type="submit" disabled={loading}>
                  {loading ? "Signing in..." : "Sign In"}
                </button>
              </form>
              <hr className="my-3" />
              <p className="text-center text-muted mb-2" style={{ fontSize: "0.85rem" }}>Demo accounts:</p>
              <div className="d-flex gap-2 justify-content-center">
                {["admin", "owner", "renter"].map(r => (
                  <button key={r} className="btn btn-sm btn-outline-secondary" onClick={() => fillDemo(r)}>
                    {r.charAt(0).toUpperCase() + r.slice(1)}
                  </button>
                ))}
              </div>
              <p className="text-center mt-3 mb-0" style={{ fontSize: "0.9rem" }}>
                Don't have an account? <Link to="/register" style={{ color: "var(--primary)" }}>Register</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
