import { motion } from "framer-motion";
import { Star, Clock, BookOpen, Lock } from "lucide-react";

export function Badge({ children, variant = "default" }) {
  const variants = {
    default: "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
    premium: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    free: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    category: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
    lab: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}>
      {variant === "premium" && <Lock size={10} />}
      {children}
    </span>
  );
}

export function MaterialCard({ material, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={() => onClick?.(material)}
      className="cursor-pointer bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700/50 flex flex-col min-w-[180px] max-w-[200px]"
    >
      <div className={`relative h-32 bg-gradient-to-br ${material.coverGradient} flex items-end p-3`}>
        <div className={`absolute top-2 right-2`}>
          <Badge variant={material.label === "Premium" ? "premium" : "free"}>{material.label}</Badge>
        </div>
        <div className="w-8 h-10 bg-white/20 rounded-sm flex items-center justify-center">
          <BookOpen size={16} className="text-white/80" />
        </div>
        {material.progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <div className="h-full bg-white/70 transition-all" style={{ width: `${material.progress}%` }} />
          </div>
        )}
      </div>
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <Badge variant="category">{material.category}</Badge>
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-tight line-clamp-2">{material.title}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{material.author}</p>
        <div className="flex items-center gap-1 mt-auto pt-1">
          <Star size={11} className="text-amber-400 fill-amber-400" />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{material.rating}</span>
          <span className="text-xs text-slate-400">({material.reviewCount.toLocaleString()})</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <Clock size={11} />
          <span>{material.readTime}</span>
        </div>
      </div>
    </motion.div>
  );
}

export function MaterialCardWide({ material, onClick }) {
  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={() => onClick?.(material)}
      className="cursor-pointer bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700/50 flex gap-0"
    >
      <div className={`w-20 flex-shrink-0 bg-gradient-to-br ${material.coverGradient} flex items-center justify-center relative`}>
        <BookOpen size={24} className="text-white/70" />
        {material.label === "Premium" && (
          <div className="absolute top-1 left-1"><Badge variant="premium"><Lock size={8} /></Badge></div>
        )}
      </div>
      <div className="p-3 flex flex-col gap-1 flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <Badge variant="category">{material.category}</Badge>
          {material.progress > 0 && (
            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">{material.progress}%</span>
          )}
        </div>
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-tight line-clamp-2">{material.title}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">{material.author}</p>
        <div className="flex items-center gap-3 mt-1">
          <div className="flex items-center gap-1">
            <Star size={11} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{material.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Clock size={11} /><span>{material.readTime}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <BookOpen size={11} /><span>{material.pages} hal</span>
          </div>
        </div>
        {material.progress > 0 && (
          <div className="mt-1.5 h-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${material.progress}%` }} />
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function AuthorAvatar({ author }) {
  return (
    <motion.div
      whileHover={{ scale: 1.08 }}
      className="flex flex-col items-center gap-2 cursor-pointer"
    >
      <div className={`w-14 h-14 rounded-full ${author.color} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
        {author.initials}
      </div>
      <div className="text-center">
        <p className="text-xs font-medium text-slate-700 dark:text-slate-200 max-w-[80px] leading-tight line-clamp-2">{author.name.split(" ").slice(-2).join(" ")}</p>
        <p className="text-[10px] text-slate-400">{author.role}</p>
      </div>
    </motion.div>
  );
}

export function SectionHeader({ title, subtitle, action, onAction }) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      {action && (
        <button onClick={onAction} className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">
          {action}
        </button>
      )}
    </div>
  );
}

export function ProgressRing({ progress, size = 48 }) {
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progress / 100) * circ;
  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={3} className="text-slate-200 dark:text-slate-700" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={3} strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" className="text-blue-500 transition-all duration-700" />
    </svg>
  );
}

export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto shadow-2xl"
      >
        <div className="sticky top-0 bg-white dark:bg-slate-800 px-5 pt-5 pb-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between rounded-t-2xl">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{title}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-600">✕</button>
        </div>
        <div className="p-5">{children}</div>
      </motion.div>
    </motion.div>
  );
}
