import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  User, Mail, Phone, MapPin, Building2, Shield,
  BadgeCheck, Lock, ArrowRight, CheckCircle2, Stethoscope,
} from "lucide-react";
import { Input, Select, Button, Alert, Divider, RoleBadge } from "../components/ui";
import { useAuth } from "../context/AuthContext";
import { ROLE_OPTIONS, AREAS, DEPARTMENTS } from "../data/constants";

// ─── Left panel – brand/info side ────────────────────────────────────────────
function BrandPanel() {
  return (
    <div className="hidden lg:flex flex-col justify-between p-10 relative overflow-hidden bg-gradient-to-br from-[#060d1a] via-[#0c1a30] to-[#060d1a] cross-pattern">
      {/* Glow orbs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-sky-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0  w-60 h-60 bg-teal-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Logo */}
      <div className="flex items-center gap-3 z-10">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center shadow-lg shadow-sky-500/30">
          <Stethoscope size={20} className="text-white" />
        </div>
        <div>
          <p className="font-display font-bold text-white text-lg leading-tight">MedCare</p>
          <p className="text-[11px] text-slate-500 tracking-widest uppercase">Employee Health System</p>
        </div>
      </div>

      {/* Center content */}
      <div className="z-10 space-y-8">
        <div>
          <h2 className="font-display text-3xl font-bold text-white leading-tight mb-3">
            Manage employee<br />
            health, <span className="text-sky-400 text-glow">seamlessly.</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            A secure, role-based platform for company doctors and superintendents to track medicines, consultations, and employee health records.
          </p>
        </div>

        {/* Feature list */}
        <div className="space-y-3">
          {[
            { icon: Stethoscope, text: "Doctor-led consultation tracking" },
            { icon: BadgeCheck,  text: "Superintendent oversight & approvals" },
            { icon: Shield,      text: "Role-based access control (RBAC)" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center flex-shrink-0">
                <Icon size={13} className="text-sky-400" />
              </div>
              <span className="text-sm text-slate-400">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Role pills preview */}
      <div className="z-10 flex items-center gap-2 flex-wrap">
        {ROLE_OPTIONS.map((r) => <RoleBadge key={r.value} role={r.value} />)}
        <span className="text-xs text-slate-600 ml-1">available roles</span>
      </div>
    </div>
  );
}

// ─── Register Page ────────────────────────────────────────────────────────────
export default function RegisterPage() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [apiError, setApiError] = useState("");
  const [success, setSuccess]   = useState(false);
  const [selectedRole, setSelectedRole] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onBlur" });

  const watchedRole = watch("role");

  const onSubmit = async (data) => {
    setApiError("");
    await new Promise((r) => setTimeout(r, 600));
    const result = registerUser(data);
    if (!result.success) { setApiError(result.error); return; }
    setSuccess(true);
    setTimeout(() => navigate("/login"), 1800);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#060d1a] flex items-center justify-center">
        <div className="text-center animate-scale-in">
          <div className="w-20 h-20 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={38} className="text-green-400" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white mb-2">Account Created!</h2>
          <p className="text-slate-500 text-sm">Redirecting you to login…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060d1a] dot-grid lg:grid lg:grid-cols-[1fr_1.1fr]">
      <BrandPanel />

      {/* Right — form */}
      <div className="flex items-center justify-center p-6 lg:p-10 min-h-screen lg:min-h-0">
        <div className="w-full max-w-[480px] animate-slide-up">

          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center shadow-lg shadow-sky-500/30">
              <Stethoscope size={17} className="text-white" />
            </div>
            <p className="font-display font-bold text-white text-lg">MedCare</p>
          </div>

          <div className="mb-7">
            <h1 className="font-display text-2xl font-bold text-white mb-1.5">Create your account</h1>
            <p className="text-sm text-slate-500">Register to access the MedCare dashboard</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">

            {/* Name */}
            <Input
              label="Full Name"
              icon={User}
              placeholder="Dr. Rahul Sharma"
              error={errors.name?.message}
              {...register("name", {
                required: "Full name is required",
                minLength: { value: 3, message: "At least 3 characters" },
              })}
            />

            {/* Email */}
            <Input
              label="Email Address"
              icon={Mail}
              type="email"
              placeholder="doctor@company.com"
              error={errors.email?.message}
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
              })}
            />

            {/* Phone */}
            <Input
              label="Phone Number"
              icon={Phone}
              type="tel"
              placeholder="+91 98765 43210"
              error={errors.phone?.message}
              {...register("phone", {
                required: "Phone number is required",
                pattern: { value: /^[+]?[\d\s\-(). ]{8,15}$/, message: "Enter a valid phone number" },
              })}
            />

            {/* Role */}
            <Select
              label="Role"
              icon={Shield}
              options={ROLE_OPTIONS}
              placeholder="Select your role"
              error={errors.role?.message}
              {...register("role", { required: "Please select a role" })}
            />

            {/* License / Employee ID — label changes by role */}
            <Input
              label={watchedRole === "doctor" ? "Medical License No." : "Employee ID"}
              icon={BadgeCheck}
              placeholder={watchedRole === "doctor" ? "e.g. MCI-2024-00123" : "e.g. EMP-00456"}
              hint={watchedRole === "doctor" ? "As issued by Medical Council of India" : "Your company employee ID"}
              error={errors.licenseNo?.message}
              {...register("licenseNo", { required: "This field is required" })}
            />

            {/* Area + Department */}
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Area"
                icon={MapPin}
                options={AREAS}
                placeholder="Select area"
                error={errors.area?.message}
                {...register("area", { required: "Required" })}
              />
              <Select
                label="Department"
                icon={Building2}
                options={DEPARTMENTS}
                placeholder="Select dept"
                error={errors.department?.message}
                {...register("department", { required: "Required" })}
              />
            </div>

            {/* Password */}
            <Input
              label="Password"
              icon={Lock}
              type="password"
              placeholder="Min 8 characters"
              hint="Use letters, numbers, and symbols"
              error={errors.password?.message}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 8, message: "At least 8 characters required" },
              })}
            />

            {/* Confirm Password */}
            <Input
              label="Confirm Password"
              icon={Lock}
              type="password"
              placeholder="Repeat your password"
              error={errors.confirmPassword?.message}
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (val) => val === watch("password") || "Passwords do not match",
              })}
            />

            {apiError && <Alert type="error">{apiError}</Alert>}

            <div className="pt-1">
              <Button type="submit" size="lg" loading={isSubmitting}>
                Create Account <ArrowRight size={16} />
              </Button>
            </div>
          </form>

          <div className="mt-5">
            <Divider text="already have an account?" />
            <div className="mt-4">
              <Link to="/login">
                <Button variant="secondary" size="md">
                  Sign In to MedCare
                </Button>
              </Link>
            </div>
          </div>

          <p className="text-center text-[11px] text-slate-700 mt-6">
            By registering, you agree to our privacy policy and HIPAA compliance guidelines.
          </p>
        </div>
      </div>
    </div>
  );
}
