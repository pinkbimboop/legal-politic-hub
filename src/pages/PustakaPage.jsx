import { motion } from "framer-motion";
import { BookMarked, Clock, CheckCircle, Download } from "lucide-react";
import { materials } from "../data/mockData";
import { MaterialCardWide, SectionHeader } from "../components/ui";
import { useState } from "react";

const TABS = ["Sedang Dibaca", "Selesai", "Tersimpan"];

export default function PustakaPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  const inProgress = materials.filter((m) => m.progress > 0 && m.progress < 100);
  const completed = materials.filter((m) => m.progress === 100);
  const saved = materials.filter((m) => m.label === "Premium");
  const tabs = [inProgress, completed, saved];

  return (
    <div className="px-4 md:px-6 py-6 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center shadow-md">
            <BookMarked size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Pustaka Saya</h1>
            <p className="text-xs text-slate-400">{materials.length} materi tersimpan</p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { icon: Clock, label: "Sedang Dibaca", count: inProgress.length, color: "text-blue-600 bg-blue-50 dark:bg-blue-900/20" },
            { icon: CheckCircle, label: "Selesai", count: completed.length, color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20" },
            { icon: Download, label: "Tersimpan", count: saved.length, color: "text-purple-600 bg-purple-50 dark:bg-purple-900/20" },
          ].map(({ icon: Icon, label, count, color }) => (
            <div key={label} className="bg-white dark:bg-slate-800 rounded-2xl p-3 border border-slate-100 dark:border-slate-700/50 text-center">
              <div className={`w-8 h-8 rounded-xl ${color} flex items-center justify-center mx-auto mb-2`}>
                <Icon size={16} />
              </div>
              <p className="text-xl font-bold text-slate-800 dark:text-slate-100">{count}</p>
              <p className="text-[10px] text-slate-400 leading-tight">{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl mb-5">
          {TABS.map((tab, i) => (
            <motion.button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
                activeTab === i
                  ? "bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-700"
              }`}
            >
              {tab} {tabs[i].length > 0 && <span className="ml-1 opacity-60">({tabs[i].length})</span>}
            </motion.button>
          ))}
        </div>

        {/* Material List */}
        <div className="space-y-3">
          {tabs[activeTab].length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-3">📚</div>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Belum ada materi di sini</p>
            </div>
          ) : (
            tabs[activeTab].map((mat, i) => (
              <motion.div
                key={mat.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <MaterialCardWide material={mat} onClick={setSelectedMaterial} />
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
