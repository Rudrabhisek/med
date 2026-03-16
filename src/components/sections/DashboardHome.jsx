import {
  Stethoscope, Pill, ClipboardList, Package, AlertTriangle,
  Activity, CheckCircle2, Clock, Users, TrendingUp, ArrowRight,
  ShieldCheck, Bell,
} from "lucide-react";
import { StatCard, Card, RoleBadge } from "../ui";
import { useAuth } from "../../context/AuthContext";
import { MOCK_STATS, MOCK_ACTIVITY } from "../../data/constants";

// Icon + color maps for activity feed
const ACTIVITY_CONFIG = {
  pill:  { icon: Pill,          color: "text-sky-400",    bg: "bg-sky-500/10"   },
  user:  { icon: Users,         color: "text-blue-400",   bg: "bg-blue-500/10"  },
  alert: { icon: AlertTriangle, color: "text-amber-400",  bg: "bg-amber-500/10" },
  check: { icon: CheckCircle2,  color: "text-green-400",  bg: "bg-green-500/10" },
};
const TAG_COLOR = {
  Dispensed:    "bg-sky-500/10   text-sky-400   border-sky-500/20",
  Consultation: "bg-blue-500/10  text-blue-400  border-blue-500/20",
  Alert:        "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Approved:     "bg-green-500/10 text-green-400 border-green-500/20",
  "New Record": "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

// ─── Role-specific welcome banner ─────────────────────────────────────────────
function WelcomeBanner({ user }) {
  const messages = {
    doctor:         { greeting: "Ready for rounds?", sub: "You have 7 pending consultations today." },
    superintendent: { greeting: "Good oversight!",   sub: "43 medicine requests awaiting your review." },
    admin:          { greeting: "System overview",   sub: "11 items require admin action today." },
  };
  const { greeting, sub } = messages[user.role] || messages.doctor;

  const gradients = {
    doctor:         "from-sky-900/40 to-blue-900/20 border-sky-500/20",
    superintendent: "from-teal-900/40 to-emerald-900/20 border-teal-500/20",
    admin:          "from-purple-900/40 to-indigo-900/20 border-purple-500/20",
  };

  const accentColors = {
    doctor:         "text-sky-400",
    superintendent: "text-teal-400",
    admin:          "text-purple-400",
  };

  return (
    <div className={`rounded-2xl border bg-gradient-to-r p-5 relative overflow-hidden ${gradients[user.role]}`}>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-5">
        <Stethoscope size={80} />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <RoleBadge role={user.role} />
          </div>
          <h2 className="font-display text-xl font-bold text-white mb-1">
            {greeting} <span className={accentColors[user.role]}>{user.name.split(" ")[0]}</span>
          </h2>
          <p className="text-sm text-slate-400">{sub}</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full flex-shrink-0">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse2" />
          <span className="text-xs text-green-400 font-medium">Online</span>
        </div>
      </div>
    </div>
  );
}

// ─── Quick actions by role ────────────────────────────────────────────────────
function QuickActions({ role, setActiveNav }) {
  const actions = {
    doctor: [
      { label: "New Consultation",    icon: ClipboardList, nav: "consultations", color: "sky" },
      { label: "Dispense Medicine",   icon: Pill,          nav: "medicines",     color: "blue" },
      { label: "View Inventory",      icon: Package,       nav: "inventory",     color: "teal" },
    ],
    superintendent: [
      { label: "Review Requests",     icon: ShieldCheck,   nav: "approvals",     color: "teal" },
      { label: "Manage Inventory",    icon: Package,       nav: "inventory",     color: "sky" },
      { label: "View Reports",        icon: TrendingUp,    nav: "reports",       color: "blue" },
    ],
    admin: [
      { label: "Manage Users",        icon: Users,         nav: "users",         color: "purple" },
      { label: "All Records",         icon: ClipboardList, nav: "patients",      color: "sky" },
      { label: "System Reports",      icon: TrendingUp,    nav: "reports",       color: "blue" },
    ],
  };

  const colorMap = {
    sky:    "bg-sky-500/10    border-sky-500/20    text-sky-400    hover:bg-sky-500/20",
    blue:   "bg-blue-500/10   border-blue-500/20   text-blue-400   hover:bg-blue-500/20",
    teal:   "bg-teal-500/10   border-teal-500/20   text-teal-400   hover:bg-teal-500/20",
    purple: "bg-purple-500/10 border-purple-500/20 text-purple-400 hover:bg-purple-500/20",
  };

  const items = actions[role] || actions.doctor;

  return (
    <Card className="p-5">
      <p className="text-[11px] text-slate-500 uppercase tracking-widest font-semibold mb-3">Quick Actions</p>
      <div className="grid grid-cols-3 gap-2.5">
        {items.map(({ label, icon: Icon, nav, color }) => (
          <button
            key={nav}
            onClick={() => setActiveNav(nav)}
            className={`flex flex-col items-center gap-2 p-3.5 rounded-xl border transition-all duration-150 ${colorMap[color]}`}
          >
            <Icon size={20} />
            <span className="text-[11px] font-semibold text-center leading-tight">{label}</span>
          </button>
        ))}
      </div>
    </Card>
  );
}

// ─── Activity Feed ────────────────────────────────────────────────────────────
function ActivityFeed() {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1e3152]">
        <div className="flex items-center gap-2">
          <Activity size={15} className="text-sky-400" />
          <p className="text-sm font-semibold text-white">Recent Activity</p>
        </div>
        <button className="flex items-center gap-1 text-[11px] text-sky-500 hover:text-sky-400 transition-colors">
          View all <ArrowRight size={12} />
        </button>
      </div>
      <div className="divide-y divide-[#1e3152]">
        {MOCK_ACTIVITY.map((item) => {
          const cfg = ACTIVITY_CONFIG[item.icon] || ACTIVITY_CONFIG.check;
          const Icon = cfg.icon;
          const tagCls = TAG_COLOR[item.tag] || TAG_COLOR.Approved;
          return (
            <div key={item.id} className="flex items-start gap-3.5 px-5 py-3.5 hover:bg-[#111f35]/40 transition-colors">
              <div className={`w-8 h-8 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                <Icon size={14} className={cfg.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-300 leading-snug">{item.text}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${tagCls}`}>
                    {item.tag}
                  </span>
                  <span className="text-[11px] text-slate-600">{item.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ─── Pending alerts / notices ─────────────────────────────────────────────────
function AlertsPanel({ role }) {
  const alerts = {
    doctor: [
      { text: "Amoxicillin stock critically low — 12 units left", level: "warn" },
      { text: "Patient EMP-1042 due for follow-up today",         level: "info" },
      { text: "3 prescriptions pending pharmacist sign-off",      level: "warn" },
    ],
    superintendent: [
      { text: "43 medicine requests awaiting approval",            level: "warn" },
      { text: "Quarterly inventory audit due in 5 days",           level: "info" },
      { text: "Dr. Kumar has 12 unapproved dispensals",           level: "warn" },
    ],
    admin: [
      { text: "2 new user registrations pending review",           level: "info" },
      { text: "System backup scheduled for tonight 02:00",         level: "info" },
      { text: "11 records flagged for data validation",            level: "warn" },
    ],
  };
  const list = alerts[role] || alerts.doctor;
  const styles = {
    warn: { cls: "border-amber-500/20 bg-amber-500/5 text-amber-300", icon: "text-amber-400" },
    info: { cls: "border-sky-500/20   bg-sky-500/5   text-sky-300",   icon: "text-sky-400"   },
  };
  return (
    <Card className="p-5">
      <div className="flex items-center gap-2 mb-3">
        <Bell size={15} className="text-amber-400" />
        <p className="text-[11px] text-slate-500 uppercase tracking-widest font-semibold">Notices</p>
      </div>
      <div className="space-y-2">
        {list.map((a, i) => {
          const s = styles[a.level];
          return (
            <div key={i} className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs ${s.cls}`}>
              <AlertTriangle size={13} className={`${s.icon} flex-shrink-0 mt-0.5`} />
              {a.text}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// ─── Stat icons map ───────────────────────────────────────────────────────────
const STAT_ICONS = {
  "Patients Seen Today":   Stethoscope,
  "Medicines Dispensed":   Pill,
  "Pending Consultations": Clock,
  "Low Stock Medicines":   AlertTriangle,
  "Total Doctors":         Users,
  "Medicine Requests":     ClipboardList,
  "Inventory Items":       Package,
  "Employees Treated":     CheckCircle2,
  "Registered Users":      Users,
  "Total Medicines":       Pill,
  "Treatments This Month": Activity,
  "Pending Approvals":     Clock,
};

// ─── Main dashboard home ──────────────────────────────────────────────────────
export default function DashboardHome({ setActiveNav }) {
  const { user } = useAuth();
  const stats = MOCK_STATS[user?.role] || MOCK_STATS.doctor;

  return (
    <div className="space-y-5 animate-fade-in">
      <WelcomeBanner user={user} />

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} icon={STAT_ICONS[s.label]} />
        ))}
      </div>

      {/* Middle row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <QuickActions role={user?.role} setActiveNav={setActiveNav} />
          <ActivityFeed />
        </div>
        <div>
          <AlertsPanel role={user?.role} />
        </div>
      </div>
    </div>
  );
}
