import { useState } from "react";
import { motion } from "framer-motion";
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
} from "lucide-react";

const slides = [
  // START SLIDE
  {
    type: "start",
    title: "Virtualization vs Containerization",
    subtitle: "Made by: Djamaoui Anas",
    icon: Server,
  },

  {
    title: "Before Virtual Machines",
    icon: Server,
    explanation: "Before virtualization, one server could run only one application.",
    content: [
      "One physical server = one OS = one application",
      "Huge waste of CPU & RAM",
      "Very expensive infrastructure",
      "If the app crashes, the server crashes",
    ],
  },
  {
    title: "Why Virtual Machines Appeared",
    icon: Layers,
    explanation: "Virtual Machines were created to optimize hardware usage.",
    content: [
      "Multiple systems on one physical server",
      "Better resource utilization",
      "Strong isolation",
      "Each VM acts like a real computer",
    ],
  },
  {
    title: "What is a Virtual Machine (VM)?",
    icon: HardDrive,
    explanation: "A VM is a complete virtual computer created by software.",
    content: [
      "Has its own OS",
      "Virtual CPU, RAM, disk",
      "Runs independently",
      "Managed by a hypervisor",
    ],
  },
  {
    title: "How Virtualization Works",
    icon: Cpu,
    explanation: "A hypervisor manages and creates Virtual Machines.",
    content: [
      "Shares physical hardware",
      "Controls resources",
      "Ensures isolation",
      "Examples: VMware, VirtualBox, Hyper-V",
    ],
  },
  {
    title: "Problems With Virtual Machines",
    icon: Shield,
    explanation: "VMs are powerful but heavy.",
    content: [
      "Full OS per VM",
      "High RAM & disk usage",
      "Slow startup (minutes)",
      "Hard to scale fast",
    ],
  },
  {
    title: "Why Containers Were Created",
    icon: Rocket,
    explanation: "Containers were designed for speed and efficiency.",
    content: [
      "Faster deployments",
      "Less resource usage",
      "Perfect for cloud & DevOps",
      "Better scalability",
    ],
  },
  {
    title: "What is a Container?",
    icon: Box,
    explanation: "A container focuses only on the application.",
    content: [
      "No full OS",
      "Shares host OS",
      "Very lightweight",
      "Starts in seconds",
    ],
  },
  {
    title: "What is Containerization",
    icon: Cloud,
    explanation: "Containerization runs apps in isolated environments.",
    content: [
      "Uses Docker & Kubernetes",
      "Fast startup",
      "Low resource usage",
      "Ideal for modern apps",
    ],
  },
  {
    title: "VMs vs Containers",
    icon: Layers,
    explanation: "Both technologies solve different problems.",
    content: [
      "VMs = full system virtualization",
      "Containers = app virtualization",
      "VMs are heavier",
      "Containers are faster",
    ],
  },

  // END SLIDE
  {
    type: "end",
    title: "Thank You 🙏",
    subtitle: "Questions?",
    icon: Rocket,
  },
];

export default function Presentation() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const progress = (index / (slides.length - 1)) * 100;
  const Icon = slide.icon;
  // START SLIDE
  if (slide.type === "start") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-white">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <Icon size={90} className="mx-auto text-emerald-400 mb-6" />
          <h1 className="text-5xl font-bold mb-4">{slide.title}</h1>
          <p className="text-emerald-300 mb-8">{slide.subtitle}</p>
          <button onClick={() => setIndex(1)} className="px-10 py-4 text-lg rounded-2xl bg-emerald-600 hover:bg-emerald-500">
            Start Presentation
          </button>
        </motion.div>
      </div>
    );
  }

  // END SLIDE
  if (slide.type === "end") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-white">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <Icon size={90} className="mx-auto text-emerald-400 mb-6" />
          </motion.div>
          <h1 className="text-5xl font-bold mb-4">{slide.title}</h1>
          <p className="text-emerald-300 text-xl">{slide.subtitle}</p>
        </motion.div>
      </div>
    );
  }

  // NORMAL SLIDES
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-white p-6">
      <div className="w-full max-w-4xl bg-slate-900/60 backdrop-blur rounded-2xl p-10 shadow-xl">
        <div className="flex justify-center mb-4">
          <Icon size={48} className="text-emerald-400" />
        </div>

        <h1 className="text-3xl font-bold text-center mb-3">{slide.title}</h1>
        <p className="text-center text-emerald-300 mb-6">{slide.explanation}</p>

        <ul className="space-y-4 text-lg">
          {slide.content.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="w-2 h-2 mt-2 bg-emerald-400 rounded-full" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-between items-center">
          <button onClick={() => setIndex(index - 1)} className="flex items-center gap-2 px-4 py-2 bg-slate-700 rounded-xl">
            <ChevronLeft /> Previous
          </button>
          <span className="opacity-70">Slide {index} / {slides.length - 2}</span>
          <button onClick={() => setIndex(index + 1)} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 rounded-xl">
            Next <ChevronRight />
          </button>
        </div>

        <div className="mt-6 h-2 bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-400 transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
