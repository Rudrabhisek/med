import { forwardRef, useState } from "react";
import { AlertCircle, Eye, EyeOff, ChevronDown } from "lucide-react";

// ─── Input ────────────────────────────────────────────────────────────────────
export const Input = forwardRef(function Input(
  { label, error, icon: Icon, hint, className = "", ...props },
  ref
) {
  const [showPw, setShowPw] = useState(false);
  const isPw = props.type === "password";

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none">
            <Icon size={15} />
          </div>
        )}
        <input
          ref={ref}
          {...props}
          type={isPw ? (showPw ? "text" : "password") : props.type}
          className={`
            w-full bg-[#111f35] border rounded-xl py-3 text-sm text-slate-200
            placeholder-slate-600 transition-all duration-200
            focus:outline-none focus:ring-2
            ${Icon ? "pl-10" : "pl-4"} ${isPw ? "pr-11" : "pr-4"}
            ${error
              ? "border-red-500/50 focus:ring-red-500/20 focus:border-red-500/50"
              : "border-[#1e3152] focus:ring-sky-500/25 focus:border-sky-500/50"
            }
            ${className}
          `}
        />
        {isPw && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPw((v) => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400 transition-colors"
          >
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
      {hint && !error && <p className="text-[11px] text-slate-600">{hint}</p>}
      {error && (
        <p className="flex items-center gap-1.5 text-[11px] text-red-400">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  );
});

// ─── Select ───────────────────────────────────────────────────────────────────
export const Select = forwardRef(function Select(
  { label, error, icon: Icon, options = [], placeholder = "Select…", className = "", ...props },
  ref
) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-widest">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none z-10">
            <Icon size={15} />
          </div>
        )}
        <select
          ref={ref}
          {...props}
          className={`
            w-full bg-[#111f35] border rounded-xl py-3 text-sm text-slate-200
            appearance-none cursor-pointer transition-all duration-200
            focus:outline-none focus:ring-2
            ${Icon ? "pl-10" : "pl-4"} pr-10
            ${error
              ? "border-red-500/50 focus:ring-red-500/20"
              : "border-[#1e3152] focus:ring-sky-500/25 focus:border-sky-500/50"
            }
            ${className}
          `}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none" />
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-[11px] text-red-400">
          <AlertCircle size={11} /> {error}
        </p>
      )}
    </div>
  );
});

// ─── Button ───────────────────────────────────────────────────────────────────
export function Button({ children, variant = "primary", size = "md", loading = false, className = "", ...props }) {
  const sizes = {
    sm: "text-xs px-4 py-2 rounded-lg",
    md: "text-sm px-5 py-3 rounded-xl",
    lg: "text-sm px-6 py-3.5 rounded-xl",
  };
  const variants = {
    primary:   "bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 w-full",
    secondary: "bg-[#111f35] hover:bg-[#1a2d4a] text-slate-300 hover:text-white border border-[#1e3152] hover:border-[#2a4470] w-full",
    ghost:     "text-slate-400 hover:text-white hover:bg-[#111f35]",
    danger:    "bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 w-full",
  };
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      className={`
        inline-flex items-center justify-center gap-2 font-display font-semibold
        transition-all duration-200 active:scale-[.98]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizes[size]} ${variants[variant]} ${className}
      `}
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          Processing…
        </>
      ) : children}
    </button>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, className = "", hover = false, glow = false }) {
  return (
    <div className={`
      bg-[#0c1628] border border-[#1e3152] rounded-2xl
      ${hover ? "hover:border-sky-500/30 hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-300 cursor-pointer" : ""}
      ${glow ? "shadow-lg shadow-sky-500/5" : ""}
      ${className}
    `}>
      {children}
    </div>
  );
}

// ─── Role Badge ───────────────────────────────────────────────────────────────
export function RoleBadge({ role }) {
  const map = {
    admin:          { label: "Admin",          cls: "bg-purple-500/10 text-purple-400 border-purple-500/30" },
    doctor:         { label: "Doctor",         cls: "bg-blue-500/10   text-blue-400   border-blue-500/30"   },
    superintendent: { label: "Superintendent", cls: "bg-teal-500/10   text-teal-400   border-teal-500/30"   },
  };
  const r = map[role] || map.admin;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${r.cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {r.label}
    </span>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
export function StatCard({ label, value, sub, color = "blue", icon: Icon }) {
  const colors = {
    blue:   { border: "border-blue-500/20",   glow: "bg-blue-500/8",    text: "text-blue-400",   icon: "bg-blue-500/10"   },
    teal:   { border: "border-teal-500/20",   glow: "bg-teal-500/8",    text: "text-teal-400",   icon: "bg-teal-500/10"   },
    amber:  { border: "border-amber-500/20",  glow: "bg-amber-500/8",   text: "text-amber-400",  icon: "bg-amber-500/10"  },
    red:    { border: "border-red-500/20",    glow: "bg-red-500/8",     text: "text-red-400",    icon: "bg-red-500/10"    },
    green:  { border: "border-green-500/20",  glow: "bg-green-500/8",   text: "text-green-400",  icon: "bg-green-500/10"  },
    purple: { border: "border-purple-500/20", glow: "bg-purple-500/8",  text: "text-purple-400", icon: "bg-purple-500/10" },
  };
  const c = colors[color] || colors.blue;
  return (
    <div className={`bg-[#0c1628] border ${c.border} rounded-2xl p-5 relative overflow-hidden hover:shadow-lg transition-all duration-300`}>
      <div className={`absolute -top-8 -right-8 w-28 h-28 rounded-full ${c.glow} blur-2xl pointer-events-none`} />
      {Icon && (
        <div className={`w-9 h-9 rounded-xl ${c.icon} flex items-center justify-center mb-3`}>
          <Icon size={17} className={c.text} />
        </div>
      )}
      <p className="text-[11px] text-slate-500 uppercase tracking-widest font-semibold mb-1">{label}</p>
      <p className={`text-2xl font-display font-bold text-white mb-1`}>{value}</p>
      <p className="text-xs text-slate-600">{sub}</p>
    </div>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────
export function Divider({ text }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-px bg-[#1e3152]" />
      {text && <span className="text-[11px] text-slate-600 font-medium whitespace-nowrap">{text}</span>}
      <div className="flex-1 h-px bg-[#1e3152]" />
    </div>
  );
}

// ─── Alert ────────────────────────────────────────────────────────────────────
export function Alert({ type = "error", children }) {
  const styles = {
    error:   "bg-red-500/8   border-red-500/20   text-red-400",
    success: "bg-green-500/8 border-green-500/20 text-green-400",
    warn:    "bg-amber-500/8 border-amber-500/20 text-amber-400",
    info:    "bg-sky-500/8   border-sky-500/20   text-sky-400",
  };
  return (
    <div className={`flex items-start gap-2.5 px-4 py-3 rounded-xl border text-sm ${styles[type]}`}>
      <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
      <span>{children}</span>
    </div>
  );
}
