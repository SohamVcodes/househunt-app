import React, { useEffect } from "react";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const colors = {
    success: { bg: "#dcfce7", border: "#16a34a", text: "#15803d", icon: "✓" },
    error: { bg: "#fee2e2", border: "#dc2626", text: "#b91c1c", icon: "✕" },
    info: { bg: "#dbeafe", border: "#2563eb", text: "#1d4ed8", icon: "ℹ" },
    warning: { bg: "#fef9c3", border: "#d97706", text: "#92400e", icon: "⚠" },
  };
  const c = colors[type] || colors.info;

  return (
    <div style={{
      position: "fixed", top: 20, right: 20, zIndex: 9999,
      background: c.bg, border: `1.5px solid ${c.border}`, color: c.text,
      padding: "14px 20px", borderRadius: 10, maxWidth: 360,
      display: "flex", alignItems: "center", gap: 10,
      boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
      animation: "fadeInUp 0.3s ease",
    }}>
      <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>{c.icon}</span>
      <span style={{ flex: 1, fontWeight: 500 }}>{message}</span>
      <button onClick={onClose} style={{ background: "none", border: "none", color: c.text, cursor: "pointer", fontSize: "1.1rem", fontWeight: 700 }}>×</button>
    </div>
  );
}
