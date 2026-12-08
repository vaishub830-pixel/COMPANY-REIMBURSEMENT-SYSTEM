import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function ProtectedRoute({
  children,
  allowedRole
}) {
  const {
    user,
    role,
    isAuthenticated,
    loading
  } = useAuth();

  const location = useLocation();

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          background: "#0f172a",
          color: "#94a3b8",
          fontFamily: "Inter, sans-serif"
        }}
      >
        Loading authentication...
      </div>
    );
  }

  // ==========================================
  // NOT LOGGED IN
  // ==========================================

  if (!isAuthenticated || !user) {

    // If trying to access Admin
    if (allowedRole === "ADMIN") {
      return (
        <Navigate
          to="/admin/login"
          state={{ from: location }}
          replace
        />
      );
    }

    // If trying to access Employee
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  // ==========================================
  // WRONG ROLE
  // ==========================================

  if (
    allowedRole &&
    role !== allowedRole
  ) {

    // Employee trying to access Admin
    if (role === "EMPLOYEE") {
      return (
        <Navigate
          to="/employee"
          replace
        />
      );
    }

    // Admin trying to access Employee
    if (role === "ADMIN") {
      return (
        <Navigate
          to="/admin"
          replace
        />
      );
    }

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // ==========================================
  // AUTHORIZED
  // ==========================================

  return children;
}

export default ProtectedRoute;