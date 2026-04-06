import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Compass, BookMarked, Settings, Scale, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { to: "/dashboard", icon: Home, label: "Beranda" },
  { to: "/eksplorasi", icon: Compass, label: "Eksplorasi" },
  { to: "/pustaka", icon: BookMarked, label: "Pustaka Saya" },
  { to: "/pengaturan", icon: Settings, label: "Pengaturan" },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  return (
    <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 z-40 py-6 px-4">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-md">
          <Scale size={18} className="text-white" />
        </div>
        <div>
          <span className="text-base font-bold text-slate-800 dark:text-white leading-tight block">Legal-Politic</span>
          <span className="text-xs text-slate-400 leading-tight">Hub</span>
        </div>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === "/dashboard"}>
            {({ isActive }) => (
              <motion.div
                whileHover={{ x: 3 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <Icon size={18} className={isActive ? "text-blue-600 dark:text-blue-400" : ""} />
                {label}
                {isActive && (
                  <motion.div layoutId="sidebar-indicator" className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                )}
              </motion.div>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
        <div className="flex items-center gap-3 px-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-bold">
            {user?.avatar}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{user?.name}</p>
            <p className="text-xs text-slate-400 truncate">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors"
        >
          <LogOut size={16} />
          Keluar
        </button>
      </div>
    </aside>
  );
}

export function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 z-40 safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === "/dashboard"}>
            {({ isActive }) => (
              <motion.div
                whileTap={{ scale: 0.88 }}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl ${
                  isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500"
                }`}
              >
                {isActive ? (
                  <motion.div layoutId="bottom-indicator">
                    <Icon size={22} className="fill-current opacity-20" strokeWidth={isActive ? 2.5 : 1.5} />
                  </motion.div>
                ) : (
                  <Icon size={22} strokeWidth={1.5} />
                )}
                <span className="text-[10px] font-medium">{label}</span>
              </motion.div>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
