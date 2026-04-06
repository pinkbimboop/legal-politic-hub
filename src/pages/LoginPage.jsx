import { useState } from "react";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Scale, Eye, EyeOff, Lock, User, AlertCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) { setError("Username dan password wajib diisi."); return; }
    setLoading(true);
    setError("");
    await new Promise((r) => setTimeout(r, 600));
    const result = login(form.username, form.password);
    if (!result.success) setError(result.error);
    setLoading(false);
  };

  const fillDemo = (type) => {
    setForm({ username: type, password: type });
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ y: [-20, 20, -20], rotate: [0, 180, 360] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear" }}
            className="absolute opacity-5"
            style={{ left: `${15 + i * 18}%`, top: `${10 + i * 15}%`, fontSize: "80px" }}
          >
            ⚖
          </motion.div>
        ))}
      </div>

      <div className="w-full max-w-sm relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
          className="bg-white/10 dark:bg-white/5 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl"
        >
          <div className="flex flex-col items-center mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg mb-4"
            >
              <Scale size={30} className="text-white" />
            </motion.div>
            <h1 className="text-2xl font-bold text-white">Legal-Politic Hub</h1>
            <p className="text-sm text-blue-200/70 mt-1">Platform Literasi Hukum & Politik</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                placeholder="Username"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 pl-10 text-white placeholder-white/40 text-sm outline-none focus:border-blue-400 focus:bg-white/15 transition-all"
              />
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type={showPass ? "text" : "password"}
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 pl-10 pr-10 text-white placeholder-white/40 text-sm outline-none focus:border-blue-400 focus:bg-white/15 transition-all"
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 bg-red-500/20 border border-red-500/30 rounded-xl px-3 py-2.5"
              >
                <AlertCircle size={15} className="text-red-400 flex-shrink-0" />
                <p className="text-xs text-red-300">{error}</p>
              </motion.div>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold py-3 rounded-xl text-sm transition-all shadow-lg shadow-blue-900/50 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
              ) : "Masuk ke Platform"}
            </motion.button>
          </form>

          <div className="mt-6">
            <p className="text-xs text-white/40 text-center mb-2">Demo akun:</p>
            <div className="flex gap-2">
              {["admin", "user"].map((type) => (
                <button
                  key={type}
                  onClick={() => fillDemo(type)}
                  className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg text-xs text-white/60 hover:text-white/80 transition-all"
                >
                  {type}/{type}
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-white/30 mt-6">
            Skripsi R&D PPKn · Literasi Hukum & Politik Digital
          </p>
        </motion.div>
      </div>
    </div>
  );
}
