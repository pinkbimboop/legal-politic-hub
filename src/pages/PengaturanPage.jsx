import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings, User, BookOpen, Sun, Moon, Monitor, Anchor,
  Type, AlignJustify, LogOut, ChevronRight, Shield, Bell
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const THEMES = [
  { id: "light", label: "Terang", icon: Sun, preview: "bg-white border-slate-200", text: "text-slate-800" },
  { id: "dark", label: "Gelap", icon: Moon, preview: "bg-slate-900 border-slate-700", text: "text-white" },
  { id: "sepia", label: "Sepia", icon: Monitor, preview: "bg-amber-50 border-amber-200", text: "text-amber-900" },
  { id: "navy", label: "Navy", icon: Anchor, preview: "bg-slate-800 border-blue-700", text: "text-blue-100" },
];

const FONTS = [
  { id: "sans", label: "Sans-serif", sample: "Hukum Tata Negara", style: "font-sans" },
  { id: "serif", label: "Serif", sample: "Hukum Tata Negara", style: "font-serif" },
];

const TABS = [
  { id: "akun", label: "Akun", icon: User },
  { id: "baca", label: "Preferensi Membaca", icon: BookOpen },
  { id: "notif", label: "Notifikasi", icon: Bell },
];

export default function PengaturanPage() {
  const { user, logout } = useAuth();
  const { prefs, updateTheme, updateFontSize, updateFontFamily } = useTheme();
  const [activeTab, setActiveTab] = useState("akun");

  return (
    <div className="px-4 md:px-6 py-6 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center shadow-md">
            <Settings size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Pengaturan</h1>
            <p className="text-xs text-slate-400">Sesuaikan pengalaman belajarmu</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto bg-slate-100 dark:bg-slate-800 p-1 rounded-xl mb-6 scrollbar-hide">
          {TABS.map(({ id, label, icon: Icon }) => (
            <motion.button
              key={id}
              whileTap={{ scale: 0.96 }}
              onClick={() => setActiveTab(id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === id
                  ? "bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700"
              }`}
            >
              <Icon size={13} />
              {label}
            </motion.button>
          ))}
        </div>

        {/* --- AKUN TAB --- */}
        {activeTab === "akun" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {/* Profile Card */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xl font-bold shadow-md">
                  {user?.avatar}
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">{user?.name}</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{user?.role}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Shield size={12} className="text-blue-500" />
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">Terverifikasi</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Info List */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
              {[
                ["Username", user?.username || user?.name?.toLowerCase().replace(" ", "")],
                ["Role", user?.role],
                ["Status Akun", "Aktif"],
                ["Versi Aplikasi", "1.0.0 (Beta)"],
              ].map(([k, v], i) => (
                <div key={k} className={`flex items-center justify-between px-4 py-3 ${i > 0 ? "border-t border-slate-50 dark:border-slate-700/50" : ""}`}>
                  <span className="text-sm text-slate-500 dark:text-slate-400">{k}</span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{v}</span>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
              {["Edit Profil", "Ubah Password", "Tentang Aplikasi"].map((item, i) => (
                <button key={item} className={`w-full flex items-center justify-between px-4 py-3 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${i > 0 ? "border-t border-slate-50 dark:border-slate-700/50" : ""}`}>
                  {item}
                  <ChevronRight size={16} className="text-slate-400" />
                </button>
              ))}
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut size={16} />
              Keluar dari Akun
            </motion.button>
          </motion.div>
        )}

        {/* --- PREFERENSI MEMBACA TAB --- */}
        {activeTab === "baca" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">

            {/* Theme Selection */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-2 mb-4">
                <Sun size={16} className="text-amber-500" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Tema Tampilan</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {THEMES.map(({ id, label, icon: Icon, preview, text }) => (
                  <motion.button
                    key={id}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => updateTheme(id)}
                    className={`relative flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                      prefs.theme === id ? "border-blue-500 shadow-sm shadow-blue-200 dark:shadow-blue-900" : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className={`w-full h-14 rounded-lg ${preview} border flex items-center justify-center`}>
                      <span className={`text-xs font-serif ${text} opacity-70`}>Aa</span>
                    </div>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>
                    {prefs.theme === id && (
                      <motion.div layoutId="theme-check" className="absolute top-1.5 right-1.5 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-[8px] text-white font-bold">✓</span>
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-2 mb-4">
                <Type size={16} className="text-blue-500" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Ukuran Teks</h3>
              </div>
              <div className="flex items-center gap-4 mb-4">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => updateFontSize(prefs.fontSize - 1)}
                  className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 font-bold text-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  A-
                </motion.button>
                <div className="flex-1">
                  <input
                    type="range"
                    min={12}
                    max={24}
                    step={1}
                    value={prefs.fontSize}
                    onChange={(e) => updateFontSize(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>Kecil (12px)</span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">{prefs.fontSize}px</span>
                    <span>Besar (24px)</span>
                  </div>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => updateFontSize(prefs.fontSize + 1)}
                  className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 font-bold text-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  A+
                </motion.button>
              </div>

              {/* Preview */}
              <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 border border-slate-100 dark:border-slate-600/50">
                <p
                  className="text-slate-700 dark:text-slate-200 leading-relaxed transition-all duration-200"
                  style={{
                    fontSize: `${prefs.fontSize}px`,
                    fontFamily: prefs.fontFamily === "serif" ? "'Georgia', serif" : "'Inter', sans-serif"
                  }}
                >
                  "Negara Indonesia adalah negara hukum." — Pasal 1 ayat (3) UUD NRI 1945
                </p>
              </div>
            </div>

            {/* Font Family */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-2 mb-4">
                <AlignJustify size={16} className="text-emerald-500" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Jenis Huruf</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {FONTS.map(({ id, label, sample, style }) => (
                  <motion.button
                    key={id}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => updateFontFamily(id)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      prefs.fontFamily === id ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20" : "border-slate-200 dark:border-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <p className={`${style} text-base font-medium text-slate-800 dark:text-slate-100 mb-1`}>{sample}</p>
                    <p className="text-xs text-slate-400">{label}</p>
                    {prefs.fontFamily === id && <div className="w-4 h-0.5 bg-blue-500 rounded-full mt-2" />}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={() => { updateTheme("light"); updateFontSize(16); updateFontFamily("sans"); }}
              className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Reset ke Bawaan
            </button>
          </motion.div>
        )}

        {/* --- NOTIFIKASI TAB --- */}
        {activeTab === "notif" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
              {[
                ["Materi Baru", "Notifikasi ketika ada materi baru ditambahkan", true],
                ["Pengingat Belajar", "Ingatkan saya untuk belajar setiap hari", true],
                ["Update Sistem", "Pemberitahuan pembaruan aplikasi", false],
                ["Email Newsletter", "Kirim ringkasan mingguan ke email", false],
              ].map(([title, desc, def], i) => {
                const [on, setOn] = useState(def);
                return (
                  <div key={title} className={`flex items-center justify-between px-4 py-4 ${i > 0 ? "border-t border-slate-50 dark:border-slate-700/50" : ""}`}>
                    <div>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{title}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
                    </div>
                    <motion.button
                      onClick={() => setOn(!on)}
                      className={`w-11 h-6 rounded-full transition-colors relative flex-shrink-0 ${on ? "bg-blue-600" : "bg-slate-200 dark:bg-slate-700"}`}
                    >
                      <motion.div
                        animate={{ x: on ? 20 : 2 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                      />
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
