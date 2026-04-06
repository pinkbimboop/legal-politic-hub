import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, BookOpen, Clock, ChevronRight, Play } from "lucide-react";
import { materials, authors, stats } from "../data/mockData";
import {
  MaterialCard, AuthorAvatar, SectionHeader, ProgressRing, Badge, Modal, MaterialCardWide
} from "../components/ui";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 20 } },
};

export default function HomePage() {
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const lastRead = materials.find((m) => m.lastRead);
  const recommended = materials.filter((m) => !m.lastRead).slice(0, 6);

  return (
    <div className="px-4 md:px-6 py-6 max-w-4xl mx-auto">
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8">

        {/* Stats Banner */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-100 dark:border-slate-700/50">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{s.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{s.unit}</p>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-0.5">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Continue Reading */}
        {lastRead && (
          <motion.div variants={itemVariants}>
            <SectionHeader title="Lanjutkan Membaca" subtitle="Materi terakhir yang Anda buka" />
            <div
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${lastRead.coverGradient} p-5 cursor-pointer`}
              onClick={() => setSelectedMaterial(lastRead)}
            >
              <motion.div whileHover={{ scale: 1.01 }} className="flex gap-4 items-center">
                <div className="relative flex-shrink-0">
                  <ProgressRing progress={lastRead.progress} size={64} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-white">{lastRead.progress}%</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <Badge variant="category">{lastRead.category}</Badge>
                  <h3 className="text-base font-bold text-white mt-1 leading-tight">{lastRead.title}</h3>
                  <p className="text-sm text-white/70 truncate">{lastRead.author}</p>
                  <div className="flex items-center gap-3 mt-2 text-white/60 text-xs">
                    <span className="flex items-center gap-1"><Clock size={11} />{lastRead.readTime}</span>
                    <span className="flex items-center gap-1"><BookOpen size={11} />{lastRead.pages} hal.</span>
                  </div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0"
                >
                  <Play size={18} className="text-white ml-0.5" fill="white" />
                </motion.div>
              </motion.div>
              <div className="mt-4 h-1.5 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${lastRead.progress}%` }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                  className="h-full bg-white/70 rounded-full"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Recommendations Carousel */}
        <motion.div variants={itemVariants}>
          <SectionHeader title="Rekomendasi Materi" subtitle="Pilihan terkurasi untuk kamu" action="Lihat Semua" />
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide snap-x">
            {recommended.map((mat) => (
              <div key={mat.id} className="snap-start flex-shrink-0">
                <MaterialCard material={mat} onClick={setSelectedMaterial} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Authors */}
        <motion.div variants={itemVariants}>
          <SectionHeader title="Pakar & Dosen" subtitle="Kenali para kontributor materi" action="Semua Penulis" />
          <div className="flex gap-6 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {authors.map((author) => (
              <div key={author.id} className="flex-shrink-0">
                <AuthorAvatar author={author} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Popular Materials */}
        <motion.div variants={itemVariants}>
          <SectionHeader title="Materi Populer" subtitle="Paling banyak dipelajari minggu ini" icon={TrendingUp} />
          <div className="space-y-3">
            {materials.slice(0, 4).map((mat, i) => (
              <motion.div
                key={mat.id}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 + 0.3 }}
              >
                <MaterialCardWide material={mat} onClick={setSelectedMaterial} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Material Detail Modal */}
      <Modal isOpen={!!selectedMaterial} onClose={() => setSelectedMaterial(null)} title={selectedMaterial?.title || ""}>
        {selectedMaterial && (
          <div className="space-y-4">
            <div className={`h-32 rounded-xl bg-gradient-to-br ${selectedMaterial.coverGradient} flex items-center justify-center`}>
              <BookOpen size={40} className="text-white/60" />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant={selectedMaterial.label === "Premium" ? "premium" : "free"}>{selectedMaterial.label}</Badge>
              <Badge variant="category">{selectedMaterial.category}</Badge>
              <Badge variant="lab">{selectedMaterial.type}</Badge>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{selectedMaterial.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{selectedMaterial.subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              {authors.find(a => a.id === selectedMaterial.authorId) && (
                <>
                  <div className={`w-8 h-8 rounded-full ${authors.find(a => a.id === selectedMaterial.authorId).color} flex items-center justify-center text-white text-xs font-bold`}>
                    {authors.find(a => a.id === selectedMaterial.authorId).initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{selectedMaterial.author}</p>
                    <p className="text-xs text-slate-400">{authors.find(a => a.id === selectedMaterial.authorId).role}</p>
                  </div>
                </>
              )}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{selectedMaterial.description}</p>
            <div className="grid grid-cols-3 gap-3">
              {[["Halaman", selectedMaterial.pages + " hal."], ["Waktu", selectedMaterial.readTime], ["Rating", "⭐ " + selectedMaterial.rating]].map(([k, v]) => (
                <div key={k} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3 text-center">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{v}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{k}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2 flex-wrap">
              {selectedMaterial.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs rounded-full">#{tag}</span>
              ))}
            </div>
            {selectedMaterial.progress > 0 && (
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Progress membaca</span><span>{selectedMaterial.progress}%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${selectedMaterial.progress}%` }} />
                </div>
              </div>
            )}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedMaterial(null)}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 rounded-xl text-sm flex items-center justify-center gap-2"
            >
              {selectedMaterial.progress > 0 ? "Lanjutkan Membaca" : "Mulai Membaca"}
              <ChevronRight size={16} />
            </motion.button>
          </div>
        )}
      </Modal>
    </div>
  );
}
