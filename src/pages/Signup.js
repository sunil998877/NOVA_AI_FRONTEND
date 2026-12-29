import React, { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import NovaAuthShell from "../components/auth/NovaAuthShell";
import { AuthDivider, GoogleSignInButton } from "../components/GoogleSignInButton";
import { Recaptcha } from "../components/Recaptcha";
import { authApi } from "../lib/api";
import { useAuth } from "../lib/AuthContext";
import { useToast } from "../components/ui/toast";

function Signup() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const inviteToken = searchParams.get("invite") || "";
  const { authed, applySession } = useAuth();
  const recaptchaRef = useRef(null);
  const [form, setForm] = useState({
    fullName: "",
    organization: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [captchaToken, setCaptchaToken] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const toast = useToast();
  const [invite, setInvite] = useState(null);
  const credentialsReady =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) &&
    form.password.length >= 8 &&
    form.confirmPassword.length > 0;

  useEffect(() => {
    if (!credentialsReady) {
      setCaptchaToken("");
    }
  }, [credentialsReady]);

  useEffect(() => {
    if (!inviteToken) return;
    let cancelled = false;
    authApi.previewInvite(inviteToken).then((res) => {
      const data = res?.data;
      if (!cancelled && data) {
        setInvite(data);
        setForm((prev) => ({
          ...prev,
          email: data.email || prev.email,
          organization: data.organization || prev.organization,
        }));
      }
    }).catch(() => {
      if (!cancelled) setError("Invite is invalid or expired");
    });
    return () => { cancelled = true; };
  }, [inviteToken]);

  if (authed) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    const token = captchaToken || recaptchaRef.current?.getToken() || "";
    if (!token) {
      setError("Please tick I'm not a robot");
      return;
    }

    setBusy(true);
    try {
      const result = await authApi.signup({
        fullName: form.fullName,
        organization: form.organization,
        email: form.email,
        password: form.password,
        confirmPassword: form.confirmPassword,
        captchaToken: token,
        inviteToken: inviteToken || undefined,
      });
      applySession(result.token, result.user);
      toast.success("Account created!", "Welcome to NOVA Email Marketer.");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Sign up failed", err.message || "Could not create account");
      setError(err.message || "Could not create account");
      recaptchaRef.current?.reset();
      setCaptchaToken("");
    } finally {
      setBusy(false);
    }
  };

  return (
    <NovaAuthShell
      eyebrow="AUTONOMOUS SALES ENGINE"
      titleTop="SIGN"
      titleAccent="UP"
      subtitle="Launch your autonomous sales engine in minutes. Discover qualified companies, personalize every email, and book meetings on autopilot."
      topActionLabel="Log in"
      topActionTo="/login"
      cardTitle="Create your account"
      cardDescription={
        invite
          ? `Join ${invite.organization || "your team"} as ${String(invite.role || "").replace(/_/g, " ").toLowerCase()}`
          : "Start sending autonomous campaigns with NOVA AI"
      }
      busy={busy}
    >
      <div className="grid gap-4">
        <GoogleSignInButton disabled={busy} />
        <AuthDivider />
        <form onSubmit={handleSubmit} className="grid gap-3.5">
          <div className="grid gap-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input
              id="name"
              placeholder="Sunil Kumar"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              required
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="organization">Organization</Label>
            <Input
              id="organization"
              placeholder="EvokeAI"
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
              required={!invite}
              disabled={Boolean(invite)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="email">Work email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              disabled={Boolean(invite?.email)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="At least 8 characters"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              minLength={8}
              required
              suffix={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="rounded-md px-2.5 py-1.5 text-[#f2eee6]/60 hover:text-[#f2eee6] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              }
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="confirm">Confirm password</Label>
            <Input
              id="confirm"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Repeat password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              required
              suffix={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="rounded-md px-2.5 py-1.5 text-[#f2eee6]/60 hover:text-[#f2eee6] transition-colors cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              }
            />
          </div>

          {credentialsReady ? <Recaptcha ref={recaptchaRef} onToken={setCaptchaToken} /> : null}

          {error ? (
            <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-300 flex items-center gap-2">
              <span className="shrink-0 size-1.5 rounded-full bg-rose-400" />
              <p className="flex-1">{error}</p>
            </div>
          ) : null}

          <Button
            type="submit"
            className="w-full h-11 rounded-full bg-[#d6ff3a] text-[#0d0d0b] font-bold hover:bg-[#c5f026] transition-colors cursor-pointer"
            disabled={busy}
          >
            {busy ? (
              <span className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" />
                <span>Creating account...</span>
              </span>
            ) : (
              "Create account"
            )}
          </Button>

          <div className="flex items-center justify-center gap-1.5 pt-0.5 text-[11px] text-[#f2eee6]/50">
            <ShieldCheck className="size-3.5 text-[#d6ff3a]" />
            <span>Enterprise 256-bit SSL encrypted</span>
          </div>

          <p className="text-center text-sm text-[#f2eee6]/62">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-[#d6ff3a] hover:underline">
              Sign in
            </Link>
          </p>

          <p className="text-center text-xs text-[#f2eee6]/45">
            <Link to="/" className="hover:text-[#f2eee6] transition-colors">
              Back to home
            </Link>
          </p>
        </form>
      </div>
    </NovaAuthShell>
  );
}

export default Signup;
