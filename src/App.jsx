import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Server,
  Cpu,
  Layers,
  Box,
  Rocket,
  HardDrive,
  Cloud,
  Shield,
  CheckCircle2,
} from "lucide-react";

const slides = [
  {
    type: "start",
    title: "Virtualization vs Containerization",
    subtitle: "Presented by: Djamaoui Anas",
    icon: Server,
  },
  {
    title: "Before Virtual Machines",
    icon: Server,
    explanation: "Legacy infrastructure was inefficient and rigid.",
    content: [
      "One physical server = one OS = one application",
      "Huge waste of CPU & RAM (under-utilization)",
      "Extremely expensive hardware maintenance",
      "Single point of failure: App crash = Server crash",
    ],
  },
  {
    title: "Why Virtual Machines Appeared",
    icon: Layers,
    explanation: "The shift toward hardware abstraction.",
    content: [
      "Run multiple OS instances on one physical machine",
      "Dramatic increase in hardware ROI",
      "Strong hardware-level isolation",
      "Each VM behaves as a fully independent computer",
    ],
  },
  {
    title: "What is a Virtual Machine (VM)?",
    icon: HardDrive,
    explanation: "A complete software-defined computer.",
    content: [
      "Bundles its own Guest Operating System",
      "Abstracts hardware via a Hypervisor",
      "Isolated RAM, Disk, and CPU allocation",
      "Highly secure due to strict boundaries",
    ],
  },
  {
    title: "Problems With Virtual Machines",
    icon: Shield,
    explanation: "The 'Heavyweight' challenge.",
    content: [
      "Resource Heavy: Each VM needs a full OS (GBs of space)",
      "Slow Boot: Takes minutes to start a full OS",
      "Scaling issues: Difficult to spin up 100s of instances fast",
      "Redundant Kernels: Every VM runs its own kernel",
    ],
  },
  {
    title: "What is a Container?",
    icon: Box,
    explanation: "The 'Lightweight' evolution.",
    content: [
      "No Guest OS: Shares the Host OS Kernel",
      "Extremely Lightweight (MBs instead of GBs)",
      "Instant Startup: Boots in milliseconds",
      "Consistent: 'Works on my machine' every time",
    ],
  },
  {
    title: "VMs vs Containers",
    icon: Layers,
    explanation: "Choosing the right tool for the job.",
    content: [
      "VMs: Best for running multiple different OS types",
      "Containers: Best for Microservices and DevOps",
      "Isolation: VMs (Hardware level) vs Containers (Process level)",
      "Speed: Containers win on agility and scaling",
    ],
  },
  {
    type: "end",
    title: "Thank You",
    icon: Rocket,
  },
];

export default function Presentation() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const progress = (index / (slides.length - 1)) * 100;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index]);

  const nextSlide = () => {
    if (index < slides.length - 1) setIndex(index + 1);
  };

  const prevSlide = () => {
    if (index > 0) setIndex(index - 1);
  };

  const Icon = slide.icon;

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 overflow-hidden">
      {/* Top Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-slate-800 z-50">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 shadow-[0_0_15px_rgba(52,211,153,0.5)]"
        />
      </div>

      <main className="flex-grow flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full max-w-4xl"
          >
            {slide.type === "start" ? (
              <div className="text-center py-20">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="inline-block p-6 rounded-3xl bg-emerald-500/10 mb-8 border border-emerald-500/20"
                >
                  <Icon size={80} className="text-emerald-400" />
                </motion.div>
                <h1 className="text-6xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                  {slide.title}
                </h1>
                <p className="text-2xl text-emerald-400/80 font-medium mb-12">{slide.subtitle}</p>
                <button
                  onClick={nextSlide}
                  className="group relative px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] active:scale-95"
                >
                  Get Started
                  <ChevronRight className="inline ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ) : slide.type === "end" ? (
              <div className="text-center py-20">
                {/* Floating Icon Animation */}
                <motion.div
                  animate={{ 
                    y: [0, -25, 0],
                    rotate: [0, 5, -5, 0] 
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-block p-6 rounded-3xl bg-emerald-500/10 mb-10 border border-emerald-500/20 shadow-[0_0_30px_rgba(52,211,153,0.1)]"
                >
                  <Icon size={100} className="text-emerald-400" />
                </motion.div>
                
                {/* Smooth Letter-by-Letter Reveal */}
                <div className="flex justify-center flex-wrap">
                  {slide.title.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                      className="text-7xl md:text-9xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500"
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </div>

                {/* Animated Accent Line */}
                <motion.div 
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "60%", opacity: 1 }}
                  transition={{ delay: 1.2, duration: 1.5 }}
                  className="h-1.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent mt-8 mx-auto rounded-full"
                />
              </div>
            ) : (
              <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-[2.5rem] p-8 md:p-14 shadow-2xl relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 blur-[100px] rounded-full" />
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                  <div className="flex-shrink-0">
                    <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700">
                      <Icon size={40} className="text-emerald-400" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h2 className="text-4xl font-bold mb-2 text-white">{slide.title}</h2>
                    <p className="text-emerald-400/90 text-lg mb-8 font-medium italic">{slide.explanation}</p>
                    <div className="grid gap-4">
                      {slide.content.map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.15 }}
                          className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                        >
                          <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-slate-200 text-lg leading-relaxed">{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Controls */}
      <footer className="p-8 flex justify-between items-center max-w-5xl mx-auto w-full">
        <button
          onClick={prevSlide}
          disabled={index === 0}
          className={`p-3 rounded-full border border-slate-700 transition-all ${
            index === 0 ? "opacity-20 cursor-not-allowed" : "hover:bg-slate-800 text-white"
          }`}
        >
          <ChevronLeft size={28} />
        </button>

        <div className="flex items-center gap-4 bg-slate-800/50 px-6 py-2 rounded-full border border-slate-700/50">
          <span className="text-sm font-mono text-slate-400">{String(index + 1).padStart(2, '0')}</span>
          <div className="w-12 h-[1px] bg-slate-600" />
          <span className="text-sm font-mono text-slate-500">{String(slides.length).padStart(2, '0')}</span>
        </div>

        <button
          onClick={nextSlide}
          disabled={index === slides.length - 1}
          className={`p-3 rounded-full border border-slate-700 transition-all ${
            index === slides.length - 1 ? "opacity-20 cursor-not-allowed" : "hover:bg-emerald-600 hover:border-emerald-500 text-white"
          }`}
        >
          <ChevronRight size={28} />
        </button>
      </footer>
    </div>
  );
}