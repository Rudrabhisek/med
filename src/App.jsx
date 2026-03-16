import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"          element={<Navigate to="/login" replace />} />
          <Route path="/login"     element={<LoginPage />} />
          <Route path="/register"  element={<RegisterPage />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } />
          <Route path="/unauthorized" element={
            <div className="min-h-screen bg-[#060d1a] flex items-center justify-center text-center px-6">
              <div>
                <p className="text-5xl mb-4">🚫</p>
                <h1 className="font-display text-xl font-bold text-white mb-2">Access Denied</h1>
                <p className="text-slate-500 text-sm mb-5">You don't have permission to view this page.</p>
                <a href="/dashboard" className="text-sky-400 text-sm hover:underline">← Return to Dashboard</a>
              </div>
            </div>
          } />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
