import React, { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import NovaAuthShell from "../components/auth/NovaAuthShell";
import { AuthDivider, GoogleSignInButton } from "../components/GoogleSignInButton";
import { Recaptcha } from "../components/Recaptcha";
import { authApi } from "../lib/api";
import { useAuth } from "../lib/AuthContext";
import { useToast } from "../components/ui/toast";
import { Eye, EyeOff, CheckCircle2, ShieldCheck, Loader2 } from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const { authed, applySession } = useAuth();
  const recaptchaRef = useRef(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [dots, setDots] = useState("");
  const toast = useToast();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const credentialsReady = emailValid && password.length > 0;

  useEffect(() => {
    if (!busy) return;
    const id = setInterval(() => setDots((d) => (d.length >= 3 ? "" : d + ".")), 400);
    return () => clearInterval(id);
  }, [busy]);

  useEffect(() => {
    if (!credentialsReady) {
      setCaptchaToken("");
    }
  }, [credentialsReady]);

  if (authed) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const token = captchaToken || recaptchaRef.current?.getToken() || "";
    if (!token) {
      setError("Please tick I'm not a robot");
      return;
    }
    setBusy(true);
    try {
      const result = await authApi.signin({ email, password, captchaToken: token });
      applySession(result.token, result.user);
      toast.success("Welcome back!", "Signed in successfully.");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Sign in failed", err.message || "Could not sign in");
      setError(err.message || "Could not sign in");
      recaptchaRef.current?.reset();
      setCaptchaToken("");
    } finally {
      setBusy(false);
    }
  };

  return (
    <NovaAuthShell
      eyebrow="AUTONOMOUS SALES ENGINE"
      titleTop="LOG"
      titleAccent="IN"
      subtitle="Autonomous lead discovery, personalized outreach, and booked meetings — NOVA AI runs your entire sales pipeline."
      topActionLabel="Create account"
      topActionTo="/signup"
      cardTitle="Welcome back"
      cardDescription="Sign in to your NOVA AI workspace"
      busy={busy}
    >
      <div className="grid gap-4">
        <GoogleSignInButton disabled={busy} />
        <AuthDivider />

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email address</Label>
            <div className="relative">
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                required
                autoComplete="email"
                className={`pr-10 transition-all duration-200 ${
                  emailValid && email.length > 0 ? "!border-[#d6ff3a]/60" : ""
                }`}
              />
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                {emailValid && email.length > 0 && (
                  <CheckCircle2 className="size-4 text-[#d6ff3a]" />
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-[#d6ff3a] hover:underline transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              required
              autoComplete="current-password"
              suffix={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="rounded-md px-2.5 py-1.5 text-[#f2eee6]/60 hover:text-[#f2eee6] transition-colors cursor-pointer"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              }
            />
          </div>

          {credentialsReady ? (
            <div className="animate-in fade-in-50 slide-in-from-top-1 duration-200">
              <Recaptcha ref={recaptchaRef} onToken={setCaptchaToken} />
            </div>
          ) : null}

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
                <span>Signing in{dots}</span>
              </span>
            ) : (
              "Sign in"
            )}
          </Button>

          <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-[#f2eee6]/50">
            <ShieldCheck className="size-3.5 text-[#d6ff3a]" />
            <span>Enterprise 256-bit SSL encrypted</span>
          </div>

          <p className="text-center text-sm text-[#f2eee6]/62">
            New here?{" "}
            <Link to="/signup" className="font-semibold text-[#d6ff3a] hover:underline">
              Create an account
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

export default Login;
