import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Mail, Lock, ArrowRight, Stethoscope, ShieldCheck,
  BadgeCheck, Shield,
} from "lucide-react";
import { Input, Button, Alert, Divider, RoleBadge } from "../components/ui";
import { useAuth } from "../context/AuthContext";

// ─── Demo credentials hint ────────────────────────────────────────────────────
function DemoHint({ users }) {
  if (!users || users.length === 0) return null;
  const sample = users.slice(0, 3);
  return (
    <div className="bg-[#111f35]/60 border border-[#1e3152] rounded-xl p-3.5 mt-4">
      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold mb-2">
        Registered Accounts (Dev Mode)
      </p>
      <div className="space-y-2">
        {sample.map((u) => (
          <div key={u.id} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <RoleBadge role={u.role} />
              <span className="text-xs text-slate-400 truncate">{u.email}</span>
            </div>
            <span className="text-[11px] text-slate-600 flex-shrink-0">
              pw: {u.password}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Login Page ───────────────────────────────────────────────────────────────
export default function LoginPage() {
  const navigate = useNavigate();
  const { login, users } = useAuth();
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onBlur" });

  const onSubmit = async (data) => {
    setApiError("");
    await new Promise((r) => setTimeout(r, 500));
    const result = login(data.email, data.password);
    if (!result.success) {
      setApiError(result.error);
      return;
    }
    // Redirect based on role
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#060d1a] dot-grid flex items-center justify-center p-5 relative overflow-hidden">
      {/* Background glows */}
      <div className="fixed top-0 left-1/3 w-[500px] h-[500px] bg-sky-700/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[400px] h-[400px] bg-teal-700/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[440px] animate-slide-up relative z-10">

        {/* Header */}
        <div className="text-center mb-8">
          {/* Logo */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 shadow-xl shadow-sky-500/30 mb-5 glow-blue">
            <Stethoscope size={30} className="text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white mb-1.5">
            Welcome to <span className="text-sky-400 text-glow">MedCare</span>
          </h1>
          <p className="text-sm text-slate-500">Sign in to your account to continue</p>
        </div>

        {/* Card */}
        <div className="bg-[#0c1628] border border-[#1e3152] rounded-2xl p-7 shadow-2xl shadow-black/40">
          {/* Role indicators */}
          <div className="flex items-center gap-2 justify-center mb-6 flex-wrap">
            <span className="text-[11px] text-slate-600">Access for:</span>
            <RoleBadge role="doctor" />
            <RoleBadge role="superintendent" />
            <RoleBadge role="admin" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <Input
              label="Email Address"
              icon={Mail}
              type="email"
              placeholder="your@company.com"
              autoFocus
              autoComplete="email"
              error={errors.email?.message}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />

            <Input
              label="Password"
              icon={Lock}
              type="password"
              placeholder="Your password"
              autoComplete="current-password"
              error={errors.password?.message}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Password too short" },
              })}
            />

            {/* Forgot password */}
            <div className="flex justify-end -mt-1">
              <button
                type="button"
                className="text-[11px] text-sky-500 hover:text-sky-400 transition-colors"
              >
                Forgot password?
              </button>
            </div>

            {apiError && <Alert type="error">{apiError}</Alert>}

            <Button type="submit" size="lg" loading={isSubmitting}>
              Sign In <ArrowRight size={16} />
            </Button>
          </form>

          {/* Security note */}
          <div className="flex items-center gap-2 mt-5 px-3 py-2.5 bg-[#111f35] rounded-xl border border-[#1e3152]">
            <ShieldCheck size={14} className="text-teal-500 flex-shrink-0" />
            <p className="text-[11px] text-slate-500">
              This system is HIPAA-compliant. Unauthorized access is prohibited.
            </p>
          </div>

          {/* Demo hint — shows registered users */}
          {users.length > 0 && <DemoHint users={users} />}
        </div>

        <Divider text="new to MedCare?" />
        <div className="mt-4">
          <Link to="/register">
            <Button variant="secondary">
              Create an Account
            </Button>
          </Link>
        </div>

        <p className="text-center text-[11px] text-slate-700 mt-5">
          © {new Date().getFullYear()} MedCare · Employee Health Management System
        </p>
      </div>
    </div>
  );
}
