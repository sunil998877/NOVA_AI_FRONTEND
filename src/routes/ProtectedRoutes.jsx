import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";
import { canOpenAdmin } from "../lib/roles";

export function RequireOnboardingIncomplete() {
  const { authed } = useAuth();

  if (!authed) {
    return <Navigate to="/login" replace />;
  }
  return <Navigate to="/sellbird" replace />;
}

export function RequireOnboardingComplete({ children }) {
  const { authed } = useAuth();

  if (!authed) {
    return <Navigate to="/login" replace />;
  }
  return children || <Outlet />;
}

export function RequireAseAdminRoute() {
  const { user } = useAuth();
  if (!canOpenAdmin(user?.role)) {
    return <Navigate to="/ase/dashboard" replace />;
  }
  return <Outlet />;
}
