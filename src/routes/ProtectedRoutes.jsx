import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";
import { useOnboarding } from "../hooks/useOnboarding";
import { canOpenAdmin } from "../lib/roles";

function GuardLoader() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="text-sm text-muted-foreground">Loading your NOVA workspace...</p>
      </div>
    </div>
  );
}

export function RequireOnboardingIncomplete() {
  const { authed } = useAuth();
  const { loading, initialized, onboardingCompleted } = useOnboarding();

  if (!authed) {
    return <Navigate to="/login" replace />;
  }
  if (!initialized || loading) {
    return <GuardLoader />;
  }
  if (onboardingCompleted) {
    return <Navigate to="/dashboard" replace />;
  }
  return <Outlet />;
}

export function RequireOnboardingComplete({ children }) {
  const { authed } = useAuth();
  const { loading, initialized, onboardingCompleted } = useOnboarding();

  if (!authed) {
    return <Navigate to="/login" replace />;
  }
  if (!initialized || loading) {
    return <GuardLoader />;
  }
  if (!onboardingCompleted) {
    return <Navigate to="/onboarding" replace />;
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
