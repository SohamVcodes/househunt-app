import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./modules/common/Home";
import Login from "./modules/common/Login";
import Register from "./modules/common/Register";
import AdminHome from "./modules/admin/AdminHome";
import AllUsers from "./modules/admin/AllUsers";
import AllProperty from "./modules/admin/AllProperty";
import AllBookingsAdmin from "./modules/admin/AllBookings";
import OwnerHome from "./modules/user/owner/OwnerHome";
import AddProperty from "./modules/user/owner/AddProperty";
import OwnerAllProperties from "./modules/user/owner/AllProperties";
import OwnerAllBookings from "./modules/user/owner/AllBookings";
import RenterHome from "./modules/user/renter/RenterHome";
import RenterAllProperties from "./modules/user/renter/AllProperties";

const getUser = () => {
  try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
};

const ProtectedRoute = ({ children, role }) => {
  const user = getUser();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminHome /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute role="admin"><AllUsers /></ProtectedRoute>} />
        <Route path="/admin/properties" element={<ProtectedRoute role="admin"><AllProperty /></ProtectedRoute>} />
        <Route path="/admin/bookings" element={<ProtectedRoute role="admin"><AllBookingsAdmin /></ProtectedRoute>} />

        {/* Owner Routes */}
        <Route path="/owner" element={<ProtectedRoute role="owner"><OwnerHome /></ProtectedRoute>} />
        <Route path="/owner/add-property" element={<ProtectedRoute role="owner"><AddProperty /></ProtectedRoute>} />
        <Route path="/owner/properties" element={<ProtectedRoute role="owner"><OwnerAllProperties /></ProtectedRoute>} />
        <Route path="/owner/bookings" element={<ProtectedRoute role="owner"><OwnerAllBookings /></ProtectedRoute>} />

        {/* Renter Routes */}
        <Route path="/renter" element={<ProtectedRoute role="renter"><RenterHome /></ProtectedRoute>} />
        <Route path="/renter/properties" element={<ProtectedRoute role="renter"><RenterAllProperties /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
