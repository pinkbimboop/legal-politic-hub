import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, Search, Grid, List, Microscope } from "lucide-react";
import { materials, categories } from "../data/mockData";
import { MaterialCard, MaterialCardWide, Badge, SectionHeader, Modal } from "../components/ui";
import { Star, Clock, BookOpen } from "lucide-react";
import { authors } from "../data/mockData";

export default function EksplorasisPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [viewMode, setViewMode] = useState("grid");
  const [search, setSearch] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  const filtered = materials.filter((m) => {
    const matchCat = activeCategory === "Semua" || m.category === activeCategory;
    const matchSearch = !search || m.title.toLowerCase().includes(search.toLowerCase()) || m.author.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="px-4 md:px-6 py-6 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-md">
            <Microscope size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">Lab Konstitusi</h1>
            <p className="text-xs text-slate-400 mt-0.5">Eksplorasi & Dinamika Politik Hukum</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari materi, penulis, topik..."
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 outline-none focus:border-blue-400 transition-colors"
          />
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 mb-5 scrollbar-hide -mx-4 px-4">
          <Filter size={15} className="flex-shrink-0 text-slate-400" />
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.94 }}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-200 dark:shadow-blue-900"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700"
              }`}
            >
              {cat}
            </motion.button>
          ))}
          <div className="flex-shrink-0 flex items-center gap-1 ml-auto">
            {[["grid", Grid], ["list", List]].map(([mode, Icon]) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === mode ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" : "text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <p className="text-xs text-slate-400 mb-4">{filtered.length} materi ditemukan</p>

        {/* Materials Grid */}
        <AnimatePresence mode="wait">
          {viewMode === "grid" ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
            >
              {filtered.map((mat, i) => (
                <motion.div
                  key={mat.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <MaterialCard material={mat} onClick={setSelectedMaterial} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {filtered.map((mat, i) => (
                <motion.div
                  key={mat.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <MaterialCardWide material={mat} onClick={setSelectedMaterial} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-slate-500 dark:text-slate-400">Tidak ada materi ditemukan</p>
            <button onClick={() => { setSearch(""); setActiveCategory("Semua"); }} className="mt-3 text-sm text-blue-600 dark:text-blue-400 hover:underline">Reset filter</button>
          </div>
        )}
      </motion.div>

      {/* Detail Modal */}
      <Modal isOpen={!!selectedMaterial} onClose={() => setSelectedMaterial(null)} title={selectedMaterial?.title || ""}>
        {selectedMaterial && (
          <div className="space-y-4">
            <div className={`h-32 rounded-xl bg-gradient-to-br ${selectedMaterial.coverGradient} flex items-center justify-center`}>
              <BookOpen size={40} className="text-white/60" />
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant={selectedMaterial.label === "Premium" ? "premium" : "free"}>{selectedMaterial.label}</Badge>
              <Badge variant="category">{selectedMaterial.category}</Badge>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{selectedMaterial.subtitle}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{selectedMaterial.description}</p>
            <div className="grid grid-cols-3 gap-3">
              {[["Rating", "⭐ " + selectedMaterial.rating], ["Halaman", selectedMaterial.pages], ["Waktu", selectedMaterial.readTime]].map(([k, v]) => (
                <div key={k} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3 text-center">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{v}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{k}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 pt-1">
              {(() => {
                const a = authors.find(x => x.id === selectedMaterial.authorId);
                return a ? (
                  <>
                    <div className={`w-10 h-10 rounded-full ${a.color} flex items-center justify-center text-white text-xs font-bold`}>{a.initials}</div>
                    <div>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{a.name}</p>
                      <p className="text-xs text-slate-400">{a.role}</p>
                    </div>
                  </>
                ) : null;
              })()}
            </div>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedMaterial(null)}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 rounded-xl text-sm"
            >
              {selectedMaterial.progress > 0 ? `Lanjutkan (${selectedMaterial.progress}%)` : "Mulai Membaca"}
            </motion.button>
          </div>
        )}
      </Modal>
    </div>
  );
}
