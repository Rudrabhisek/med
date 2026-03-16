import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { STORAGE_KEYS, PERMISSIONS } from "../data/constants";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUsers   = localStorage.getItem(STORAGE_KEYS.USERS);
      const savedSession = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (savedUsers)   setUsers(JSON.parse(savedUsers));
      if (savedSession) setUser(JSON.parse(savedSession));
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  // ─── Register ──────────────────────────────────────────────────────────────
  const register = useCallback((data) => {
    const emailExists = users.find(
      (u) => u.email.toLowerCase() === data.email.toLowerCase()
    );
    if (emailExists) return { success: false, error: "This email is already registered." };

    const licenseExists = data.licenseNo && users.find(
      (u) => u.licenseNo && u.licenseNo === data.licenseNo
    );
    if (licenseExists) return { success: false, error: "License / Employee ID already in use." };

    const newUser = {
      ...data,
      id:        crypto.randomUUID(),
      status:    "active",          // admin could set "pending" for approval flows later
      createdAt: new Date().toISOString(),
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}&backgroundColor=0ea5e9&fontFamily=Arial`,
    };
    setUsers((prev) => [...prev, newUser]);
    return { success: true };
  }, [users]);

  // ─── Login ─────────────────────────────────────────────────────────────────
  const login = useCallback((email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (!found)               return { success: false, error: "No account found with this email." };
    if (found.password !== password) return { success: false, error: "Incorrect password." };
    if (found.status === "suspended")
      return { success: false, error: "Your account has been suspended. Contact admin." };

    const sessionUser = { ...found };
    delete sessionUser.password; // never store password in session
    setUser(sessionUser);
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionUser));
    return { success: true, user: sessionUser };
  }, [users]);

  // ─── Logout ────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }, []);

  // ─── Permission check ─────────────────────────────────────────────────────
  const can = useCallback((permission) => {
    if (!user) return false;
    return PERMISSIONS[user.role]?.[permission] ?? false;
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, users, loading, register, login, logout, can }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
};
