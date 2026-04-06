import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Scale, ArrowRight, BookOpen, Star, Plus, Minus, ChevronRight, Play } from "lucide-react";
import { materials } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

const FadeUp = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    className={className}
  >
    {children}
  </motion.div>
);

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl shadow-sm border-b border-slate-100 dark:border-slate-800" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-slate-900 dark:bg-white flex items-center justify-center transition-transform group-hover:scale-105">
            <Scale size={16} className="text-white dark:text-slate-900" />
          </div>
          <span className="font-extrabold text-slate-900 dark:text-white text-lg tracking-tight">
            Legal-Politic <span className="text-blue-600 dark:text-blue-500">Hub</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          {user ? (
            <Link to="/dashboard" className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-full transition-colors shadow-lg shadow-blue-500/30">
              Buka Dashboard <ArrowRight size={14} />
            </Link>
          ) : (
            <>
              <Link to="/login" className="hidden sm:block text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-2 transition-colors">
                Masuk
              </Link>
              <Link to="/login" className="flex items-center gap-2 px-6 py-2 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold rounded-full transition-all shadow-md">
                Mulai
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.header>
  );
}

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[85vh]">
      {/* Seamless Smooth Background Container */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Soft abstract blobs mimicking the "no borders" smooth vibe */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-100 dark:bg-blue-900/20 rounded-full blur-[120px] opacity-70" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] bg-amber-50 dark:bg-amber-900/10 rounded-full blur-[100px] opacity-70" />
        <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[40%] bg-emerald-50 dark:bg-emerald-900/10 rounded-full blur-[120px] opacity-70" />
        {/* Gradient fade to white at the bottom to blend with the next section naturally */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white dark:from-slate-950 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider mb-8 shadow-sm backdrop-blur-sm"
        >
          <span>Platform Literasi R&D</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-6"
        >
          Selamat Datang di <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
            Legal-Politic Hub
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Laboratorium digital interaktif yang dirancang untuk mempermudah pemahaman Konstitusi, Hukum Tata Negara, dan Dinamika Politik Indonesia secara komprehensif.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <button
            onClick={() => navigate("/login")}
            className="group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full text-base transition-all shadow-xl shadow-blue-500/30 flex items-center gap-3 mx-auto"
          >
            Mulai Belajar Sekarang
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* Hero Carousels - Book Covers floating like Malaka Books */}
      <div className="relative w-full mt-20 overflow-hidden z-10 hidden sm:block">
        <div className="flex gap-4 px-5 mx-auto max-w-7xl overflow-x-auto scrollbar-hide pb-10 snap-x justify-center">
          {materials.slice(0, 5).map((mat, i) => (
            <motion.div
              key={mat.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => navigate("/login")}
              className="flex-shrink-0 w-48 h-64 rounded-2xl bg-gradient-to-br shadow-xl cursor-pointer overflow-hidden relative group snap-center"
              style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${mat.coverGradient} opacity-90`} />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <div className="bg-white/20 backdrop-blur-md px-3 py-2 rounded-xl">
                  <h3 className="text-white font-bold text-sm line-clamp-2 leading-tight">{mat.title}</h3>
                  <p className="text-white/80 text-[10px] mt-1 line-clamp-1">{mat.author}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EksplorasiSection() {
  const navigate = useNavigate();

  return (
    <section className="py-20 relative z-20">
      <div className="max-w-6xl mx-auto px-5">
        <FadeUp className="mb-12 border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            Eksplorasi
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
            Temukan berbagai modul, studi putusan, dan simulasi yang memperkaya wawasan tata negara Anda.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {materials.map((mat, i) => (
            <FadeUp key={mat.id} delay={i * 0.05}>
              <div
                onClick={() => navigate("/login")}
                className="group flex flex-col h-full bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700 transition-all cursor-pointer"
              >
                {/* Book Cover Replica */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 flex justify-center">
                  <div className={`w-32 h-44 rounded-xl bg-gradient-to-br ${mat.coverGradient} relative shadow-md group-hover:shadow-lg transition-transform group-hover:-translate-y-1`}>
                    <div className="absolute top-2 left-2 right-2">
                       <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider bg-white/20 text-white backdrop-blur-sm">
                         {mat.type}
                       </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wide">
                      {mat.category}
                    </span>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${mat.label === "Premium" ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"}`}>
                      {mat.label}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 leading-snug mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {mat.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                    <span className={`w-4 h-4 rounded-full flex justify-center items-center text-[8px] text-white ${materials.find(a => a.author === mat.author)?.coverAccent || 'bg-slate-400'}`}>
                      {mat.author.split(' ').map(n=>n[0]).slice(0,2).join('')}
                    </span>
                    {mat.author}
                  </p>
                  
                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="text-amber-400 fill-amber-400" />
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{mat.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-400">
                      <BookOpen size={12} />
                      <span className="text-[10px] font-medium">{mat.pages} hal</span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <button onClick={() => navigate("/login")} className="px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white font-semibold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              Lihat Semua Materi
            </button>
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Apa itu Legal-Politic Hub?",
    a: "Legal-Politic Hub adalah laboratorium digital interaktif yang menyajikan literatur, analisis putusan Mahkamah Konstitusi, dan simulasi legislasi bagi mahasiswa, praktisi, maupun masyarakat umum untuk mendalami hukum ketatanegaraan.",
  },
  {
    q: "Apakah seluruh fitur di platform ini dapat diakses secara gratis?",
    a: "Ya! Karena platform ini dibangun dalam rangka R&D untuk edukasi, seluruh materi dasar dan beberapa kajian lanjutan secara penuh dapat diakses dengan mendaftar akun gratis.",
  },
  {
    q: "Siapa saja yang menyusun materi di platform ini?",
    a: "Sumber materi kami dikurasi dari analisis pakar Hukum Tata Negara terkemuka di Indonesia, literatur akademik kredibel, serta riset independen mengenai putusan MK dan regulasi.",
  },
  {
    q: "Bagaimana cara melakukan simulasi Legislative Drafting?",
    a: "Silakan buat akun dan masuk ke Dashboard. Di bagian Eksplorasi, pilih kategori 'Legislasi'. Anda akan menemukan modul interaktif yang menuntun Anda langkah demi langkah layaknya perumus kebijakan di Parlemen.",
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 relative z-20">
      <div className="max-w-3xl mx-auto px-5">
        <FadeUp className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3">
            Punya pertanyaan lain? Kami mengumpulkan hal-hal yang sering ditanyakan di sini.
          </p>
        </FadeUp>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <FadeUp key={i} delay={i * 0.1}>
                <div 
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-blue-200 bg-white dark:border-blue-900/50 dark:bg-slate-800/50 shadow-md shadow-blue-100 dark:shadow-none' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 hover:border-blue-100 dark:hover:border-slate-700'}`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                  >
                    <span className={`font-bold pr-4 ${isOpen ? 'text-blue-700 dark:text-blue-400' : 'text-slate-800 dark:text-slate-200'}`}>
                      {faq.q}
                    </span>
                    <div className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 md:px-6 pb-6 text-slate-600 dark:text-slate-400 text-sm leading-relaxed border-t border-dashed border-slate-100 dark:border-slate-800 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 py-10 border-t border-slate-200 dark:border-slate-800 relative z-20">
      <div className="max-w-6xl mx-auto px-5 text-center flex flex-col justify-center items-center space-y-4">
        <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-white flex items-center justify-center">
            <Scale size={20} className="text-white dark:text-slate-900" />
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
          Legal-Politic Hub © 2025
        </p>
        <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">
          Platform R&D Literasi Hukum dan Politik Digital.
        </p>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="font-sans antialiased text-slate-900 dark:text-white bg-white dark:bg-slate-950 transition-colors duration-300 relative">
      <Navbar />
      <HeroSection />
      <EksplorasiSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
