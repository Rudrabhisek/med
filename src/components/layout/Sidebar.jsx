import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, Pill, ClipboardList, BarChart3,
  Settings, LogOut, ChevronLeft, Menu, Stethoscope, ShieldCheck,
  Package, FileText, UserCog,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { RoleBadge } from "../ui";

// Role-based navigation configuration
const NAV_BY_ROLE = {
  doctor: [
    { id: "dashboard",    label: "Dashboard",       icon: LayoutDashboard },
    { id: "patients",     label: "Patient Records",  icon: Users },
    { id: "medicines",    label: "Dispense Medicine",icon: Pill },
    { id: "consultations",label: "Consultations",    icon: ClipboardList },
    { id: "inventory",    label: "Inventory View",   icon: Package },
    { id: "reports",      label: "Reports",          icon: BarChart3 },
  ],
  superintendent: [
    { id: "dashboard",    label: "Dashboard",        icon: LayoutDashboard },
    { id: "patients",     label: "Employee Records", icon: Users },
    { id: "medicines",    label: "Medicine Requests",icon: Pill },
    { id: "inventory",    label: "Inventory",        icon: Package },
    { id: "approvals",    label: "Approvals",        icon: ShieldCheck },
    { id: "reports",      label: "Reports",          icon: BarChart3 },
  ],
  admin: [
    { id: "dashboard",    label: "Dashboard",        icon: LayoutDashboard },
    { id: "users",        label: "User Management",  icon: UserCog },
    { id: "patients",     label: "All Records",      icon: Users },
    { id: "medicines",    label: "Medicines",        icon: Pill },
    { id: "inventory",    label: "Inventory",        icon: Package },
    { id: "reports",      label: "Reports",          icon: BarChart3 },
  ],
};

const ROLE_GRADIENT = {
  doctor:         "from-blue-500 to-sky-600",
  superintendent: "from-teal-500 to-emerald-600",
  admin:          "from-purple-500 to-indigo-600",
};

export default function Sidebar({ activeNav, setActiveNav, collapsed, setCollapsed }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = NAV_BY_ROLE[user?.role] || NAV_BY_ROLE.doctor;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className={`
      flex flex-col h-full bg-[#0c1628] border-r border-[#1e3152]
      transition-all duration-300 ease-in-out flex-shrink-0
      ${collapsed ? "w-[66px]" : "w-60"}
    `}>
      {/* Logo row */}
      <div className={`
        flex items-center h-16 border-b border-[#1e3152] px-4 gap-3
        ${collapsed ? "justify-center" : "justify-between"}
      `}>
        {!collapsed ? (
          <>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${ROLE_GRADIENT[user?.role] || "from-sky-500 to-blue-600"} flex items-center justify-center shadow-lg flex-shrink-0`}>
                <Stethoscope size={16} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-white text-sm leading-tight truncate">MedCare</p>
                <p className="text-[9px] text-slate-600 uppercase tracking-widest truncate">Health System</p>
              </div>
            </div>
            <button
              onClick={() => setCollapsed(true)}
              className="p-1.5 rounded-lg text-slate-600 hover:text-slate-300 hover:bg-[#111f35] transition-colors flex-shrink-0"
            >
              <ChevronLeft size={15} />
            </button>
          </>
        ) : (
          <button onClick={() => setCollapsed(false)} className="p-1.5 rounded-lg text-slate-600 hover:text-slate-300 hover:bg-[#111f35] transition-colors">
            <Menu size={17} />
          </button>
        )}
      </div>

      {/* Role badge (expanded) */}
      {!collapsed && user && (
        <div className="px-4 pt-4 pb-2">
          <RoleBadge role={user.role} />
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-2.5 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeNav === id;
          return (
            <button
              key={id}
              onClick={() => setActiveNav(id)}
              title={collapsed ? label : undefined}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-150 group
                ${collapsed ? "justify-center" : ""}
                ${isActive
                  ? "bg-[#111f35] text-white border border-[#1e3152]"
                  : "text-slate-500 hover:text-slate-200 hover:bg-[#111f35]/70"
                }
              `}
            >
              <Icon
                size={17}
                className={isActive
                  ? user?.role === "admin" ? "text-purple-400"
                    : user?.role === "superintendent" ? "text-teal-400"
                    : "text-sky-400"
                  : "group-hover:text-slate-300 transition-colors"
                }
              />
              {!collapsed && (
                <>
                  <span className="flex-1 text-left truncate">{label}</span>
                  {isActive && (
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                      user?.role === "admin" ? "bg-purple-400"
                      : user?.role === "superintendent" ? "bg-teal-400"
                      : "bg-sky-400"
                    }`} />
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="px-2.5">
        <div className="h-px bg-[#1e3152]" />
      </div>

      {/* Settings */}
      <div className="px-2.5 pt-2">
        <button
          onClick={() => setActiveNav("settings")}
          title={collapsed ? "Settings" : undefined}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
            transition-all duration-150 group
            ${collapsed ? "justify-center" : ""}
            ${activeNav === "settings"
              ? "bg-[#111f35] text-white border border-[#1e3152]"
              : "text-slate-500 hover:text-slate-200 hover:bg-[#111f35]/70"
            }
          `}
        >
          <Settings size={17} className="group-hover:text-slate-300 transition-colors" />
          {!collapsed && <span>Settings</span>}
        </button>
      </div>

      {/* User profile + logout */}
      <div className="p-3 border-t border-[#1e3152] mt-2">
        {!collapsed && user && (
          <div className="flex items-center gap-2.5 px-2 py-2 mb-1.5 rounded-xl hover:bg-[#111f35] transition-colors">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-xl border border-[#1e3152] flex-shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate leading-tight">{user.name}</p>
              <p className="text-[10px] text-slate-600 truncate">{user.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          title={collapsed ? "Sign Out" : undefined}
          className={`
            w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium
            text-slate-600 hover:text-red-400 hover:bg-red-500/5 transition-all duration-150
            ${collapsed ? "justify-center" : ""}
          `}
        >
          <LogOut size={15} />
          {!collapsed && "Sign Out"}
        </button>
      </div>
    </aside>
  );
}
