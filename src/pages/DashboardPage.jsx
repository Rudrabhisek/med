import { useState } from "react";
import { Bell, Search, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/layout/Sidebar";
import { RoleBadge } from "../components/ui";
import DashboardHome from "../components/sections/DashboardHome";
import ComingSoon from "../components/sections/ComingSoon";

const PAGE_META = {
  dashboard:     { title: "Dashboard",         desc: "Overview & activity" },
  patients:      { title: "Patient Records",   desc: "Employee health records" },
  medicines:     { title: "Medicines",         desc: "Dispensing & prescription" },
  consultations: { title: "Consultations",     desc: "Doctor consultations log" },
  inventory:     { title: "Inventory",         desc: "Medicine stock management" },
  approvals:     { title: "Approvals",         desc: "Pending authorization queue" },
  reports:       { title: "Reports",           desc: "Analytics & statistics" },
  users:         { title: "User Management",   desc: "Doctors & superintendents" },
  settings:      { title: "Settings",          desc: "Account & system settings" },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeNav, setActiveNav]     = useState("dashboard");
  const [collapsed, setCollapsed]     = useState(false);
  const [searchOpen, setSearchOpen]   = useState(false);
  const [notifOpen, setNotifOpen]     = useState(false);

  const meta = PAGE_META[activeNav] || PAGE_META.dashboard;

  const renderContent = () => {
    if (activeNav === "dashboard") return <DashboardHome setActiveNav={setActiveNav} />;
    return (
      <ComingSoon
        title={meta.title}
        description={`The ${meta.title} module is planned for Phase 2 of MedCare development.`}
      />
    );
  };

  return (
    <div className="flex h-screen bg-[#060d1a] overflow-hidden">
      <Sidebar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* ── Top bar ─────────────────────────────────────────────────────── */}
        <header className="h-14 bg-[#0c1628] border-b border-[#1e3152] flex items-center px-5 gap-4 flex-shrink-0">
          {/* Page title */}
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-sm font-bold text-white truncate">
              {meta.title}
            </h1>
            <p className="text-[10px] text-slate-600 hidden sm:block">{meta.desc}</p>
          </div>

          {/* Search */}
          <div className={`flex items-center transition-all duration-200 ${searchOpen ? "w-52" : "w-auto"}`}>
            {searchOpen ? (
              <input
                autoFocus
                onBlur={() => setSearchOpen(false)}
                placeholder="Search records, medicines…"
                className="w-full bg-[#111f35] border border-[#1e3152] rounded-xl px-3 py-1.5 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500/50"
              />
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-xl text-slate-600 hover:text-white hover:bg-[#111f35] transition-colors"
              >
                <Search size={16} />
              </button>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen((v) => !v)}
              className="relative p-2 rounded-xl text-slate-600 hover:text-white hover:bg-[#111f35] transition-colors"
            >
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400 ring-2 ring-[#0c1628]" />
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-11 w-72 bg-[#0c1628] border border-[#1e3152] rounded-2xl shadow-2xl shadow-black/50 z-50 overflow-hidden animate-scale-in">
                <div className="px-4 py-3 border-b border-[#1e3152]">
                  <p className="text-xs font-semibold text-white">Notifications</p>
                </div>
                {[
                  { text: "Low stock: Amoxicillin 12 units", time: "5m ago", type: "warn" },
                  { text: "Request #MR-0091 pending your review", time: "1h ago", type: "info" },
                  { text: "EMP-1042 follow-up reminder", time: "2h ago", type: "info" },
                ].map((n, i) => (
                  <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-[#111f35] transition-colors border-b border-[#1e3152]/50">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${n.type === "warn" ? "bg-amber-400" : "bg-sky-400"}`} />
                    <div>
                      <p className="text-xs text-slate-300">{n.text}</p>
                      <p className="text-[10px] text-slate-600 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
                <div className="px-4 py-2.5">
                  <button className="text-[11px] text-sky-500 hover:text-sky-400 transition-colors">View all notifications</button>
                </div>
              </div>
            )}
          </div>

          {/* User chip */}
          {user && (
            <div className="flex items-center gap-2.5 pl-3 border-l border-[#1e3152]">
              <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-xl border border-[#1e3152]" />
              <div className="hidden md:block">
                <p className="text-xs font-semibold text-white leading-tight">{user.name}</p>
                <div className="mt-0.5"><RoleBadge role={user.role} /></div>
              </div>
              <ChevronDown size={13} className="text-slate-600 hidden md:block" />
            </div>
          )}
        </header>

        {/* ── Page content ─────────────────────────────────────────────────── */}
        <main className="flex-1 overflow-y-auto p-5 lg:p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
