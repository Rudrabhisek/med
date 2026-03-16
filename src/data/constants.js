// ─── RBAC Roles ──────────────────────────────────────────────────────────────
export const ROLES = {
  ADMIN:          { value: "admin",          label: "Admin",          color: "purple" },
  DOCTOR:         { value: "doctor",         label: "Doctor",         color: "blue" },
  SUPERINTENDENT: { value: "superintendent", label: "Superintendent", color: "teal" },
};

export const ROLE_OPTIONS = Object.values(ROLES);

// Role-based permissions map
export const PERMISSIONS = {
  admin: {
    canViewAllRecords:    true,
    canManageMedicines:   true,
    canManageUsers:       true,
    canViewReports:       true,
    canApproveRequests:   true,
    canDispenseMedicine:  true,
    canViewInventory:     true,
  },
  doctor: {
    canViewAllRecords:    true,
    canManageMedicines:   false,
    canManageUsers:       false,
    canViewReports:       true,
    canApproveRequests:   false,
    canDispenseMedicine:  true,
    canViewInventory:     true,
  },
  superintendent: {
    canViewAllRecords:    true,
    canManageMedicines:   true,
    canManageUsers:       false,
    canViewReports:       true,
    canApproveRequests:   true,
    canDispenseMedicine:  false,
    canViewInventory:     true,
  },
};

// ─── Areas ───────────────────────────────────────────────────────────────────
export const AREAS = [
  { value: "jaipur",   label: "Jaipur" },
  { value: "cholera",  label: "Cholera" },
  { value: "gurgaon",  label: "Gurgaon" },
  { value: "kerala",   label: "Kerala" },
  { value: "delhi",    label: "Delhi" },
  { value: "mumbai",   label: "Mumbai" },
];

// ─── Departments ─────────────────────────────────────────────────────────────
export const DEPARTMENTS = [
  { value: "manufacturing", label: "Manufacturing" },
  { value: "hub",           label: "Hub" },
  { value: "ho",            label: "HO (Head Office)" },
  { value: "logistics",     label: "Logistics" },
  { value: "sales",         label: "Sales & Marketing" },
  { value: "hr",            label: "Human Resources" },
  { value: "it",            label: "IT & Technology" },
  { value: "finance",       label: "Finance" },
  { value: "operations",    label: "Operations" },
  { value: "quality",       label: "Quality Control" },
];

// ─── Storage Keys ─────────────────────────────────────────────────────────────
export const STORAGE_KEYS = {
  USERS:   "medcare_users",
  SESSION: "medcare_session",
};

// ─── Role color map ───────────────────────────────────────────────────────────
export const ROLE_COLORS = {
  admin:          { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/30", dot: "bg-purple-400" },
  doctor:         { bg: "bg-blue-500/10",   text: "text-blue-400",   border: "border-blue-500/30",   dot: "bg-blue-400"   },
  superintendent: { bg: "bg-teal-500/10",   text: "text-teal-400",   border: "border-teal-500/30",   dot: "bg-teal-400"   },
};

// ─── Dashboard stat mock data (per role) ─────────────────────────────────────
export const MOCK_STATS = {
  doctor: [
    { label: "Patients Seen Today",   value: "24",   sub: "+3 from yesterday",    color: "blue"   },
    { label: "Medicines Dispensed",   value: "118",  sub: "This month",           color: "teal"   },
    { label: "Pending Consultations", value: "7",    sub: "Awaiting review",      color: "amber"  },
    { label: "Low Stock Medicines",   value: "4",    sub: "Need reorder",         color: "red"    },
  ],
  superintendent: [
    { label: "Total Doctors",         value: "12",   sub: "Active this month",    color: "blue"   },
    { label: "Medicine Requests",     value: "43",   sub: "Pending approval",     color: "amber"  },
    { label: "Inventory Items",       value: "286",  sub: "Total SKUs",           color: "teal"   },
    { label: "Employees Treated",     value: "1,240",sub: "YTD",                  color: "green"  },
  ],
  admin: [
    { label: "Registered Users",      value: "58",   sub: "Doctors + Supers",     color: "purple" },
    { label: "Total Medicines",       value: "286",  sub: "In inventory",         color: "teal"   },
    { label: "Treatments This Month", value: "1,840",sub: "+12% vs last month",   color: "green"  },
    { label: "Pending Approvals",     value: "11",   sub: "Require admin action", color: "amber"  },
  ],
};

// ─── Recent activity mock (per role) ─────────────────────────────────────────
export const MOCK_ACTIVITY = [
  { id: 1, icon: "pill",    text: "Paracetamol 500mg dispensed to EMP-1042",   time: "5 min ago",  tag: "Dispensed"  },
  { id: 2, icon: "user",    text: "Dr. Priya Nair reviewed patient EMP-2031",  time: "18 min ago", tag: "Consultation"},
  { id: 3, icon: "alert",   text: "Amoxicillin stock below threshold (12 left)",time: "1 hr ago",  tag: "Alert"      },
  { id: 4, icon: "check",   text: "Medicine request #MR-0091 approved",        time: "2 hr ago",   tag: "Approved"   },
  { id: 5, icon: "pill",    text: "Cetirizine 10mg dispensed to EMP-3015",     time: "3 hr ago",   tag: "Dispensed"  },
  { id: 6, icon: "user",    text: "New patient record created: EMP-4077",      time: "5 hr ago",   tag: "New Record" },
];
