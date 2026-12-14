import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "../lib/AuthContext";
import { onboardingApi } from "../services/onboardingApi";

const OnboardingContext = createContext(null);

export function OnboardingProvider({ children }) {
  const { authed, token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  const refresh = useCallback(async () => {
    if (!authed || !token) {
      setData(null);
      setInitialized(false);
      setLoading(false);
      setError("");
      return null;
    }
    setLoading(true);
    setError("");
    try {
      const res = await onboardingApi.getOnboarding();
      setData(res);
      setInitialized(true);
      return res;
    } catch (err) {
      setError(err.message || "Could not load onboarding status");
      setInitialized(true);
      return null;
    } finally {
      setLoading(false);
    }
  }, [authed, token]);

  useEffect(() => {
    if (authed && token) {
      refresh();
    } else {
      setData(null);
      setInitialized(false);
      setLoading(false);
      setError("");
    }
  }, [authed, token, refresh]);

  const applyUpdate = useCallback((next) => {
    if (!next) return;
    setData((prev) => ({
      ...(prev || {}),
      ...next,
      onboardingCompleted:
        next.onboardingCompleted !== undefined
          ? Boolean(next.onboardingCompleted)
          : Boolean(next.profile?.onboarding_completed ?? prev?.onboardingCompleted),
      onboardingStep:
        next.onboardingStep !== undefined
          ? Number(next.onboardingStep)
          : Number(next.profile?.onboarding_step ?? prev?.onboardingStep ?? 1),
    }));
    setInitialized(true);
  }, []);

  const value = useMemo(
    () => ({
      loading,
      initialized,
      error,
      data,
      profile: data?.profile || null,
      onboardingCompleted: Boolean(data?.onboardingCompleted ?? data?.profile?.onboarding_completed),
      onboardingStep: Number(data?.onboardingStep ?? data?.profile?.onboarding_step ?? 1),
      channelReadiness: data?.channelReadiness || {},
      discoveryProviders: data?.discoveryProviders || [],
      refresh,
      applyUpdate,
    }),
    [loading, initialized, error, data, refresh, applyUpdate]
  );

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return ctx;
}
