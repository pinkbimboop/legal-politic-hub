import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 animate-pulse" />
          <p className="text-sm text-slate-400">Memuat Legal-Politic Hub...</p>
        </div>
      </div>
    );
  }
  return user ? <Outlet /> : <Navigate to="/login" state={{ from: "/dashboard" }} replace />;
}
