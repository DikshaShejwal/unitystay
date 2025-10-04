import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ allowRoles }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("unity_current_user") || "null");
  const role = user?.role || localStorage.getItem("role") || "student";

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowRoles && allowRoles.length > 0 && !allowRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}


