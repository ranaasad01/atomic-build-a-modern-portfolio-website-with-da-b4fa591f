"use client";

import { motion } from "framer-motion";
import { Monitor, Code2, Brain, Server, Wrench, Cpu, Globe, Package } from 'lucide-react';
import { fadeInUp, staggerContainer, slideInLeft } from "@/lib/motion";

const iconMap: Record<string, React.ElementType> = {
  Monitor,
  Code2,
  Brain,
  Server,
  Wrench,
  Cpu,
  Globe,
  Package,
};

const categories = [
  {
    id: "hardware",
    title: "Hardware",
    icon: "Monitor",
    items: [
      { name: "Laptop", desc: "Primary development machine for all AI/ML workloads and software engineering." },
      { name: "GPU (Cloud)", desc: "AWS SageMaker and Google Colab for GPU-intensive model training and fine-tuning." },
      { name: "Dual Monitor Setup", desc: "One screen for code, one for documentation, dashboards, and model outputs." },
    ],
  },
  {
    id: "editor",
    title: "Editor & Terminal",
    icon: "Code2",
    items: [
      { name: "VS Code", desc: "Primary code editor with Python, Pylance, GitLens, and GitHub Copilot extensions." },
      { name: "Jupyter Notebooks", desc: "For exploratory data analysis, model prototyping, and research experiments." },
      { name: "Windows Terminal + WSL2", desc: "Linux development environment on Windows via WSL2 for seamless tooling." },
      { name: "GitHub Copilot", desc: "AI pair programmer for accelerating boilerplate and exploring API patterns." },
    ],
  },
  {
    id: "languages",
    title: "Languages & Frameworks",
    icon: "Brain",
    items: [
      { name: "Python", desc: "Primary language for all ML, DL, and backend development." },
      { name: "JavaScript / TypeScript", desc: "For frontend development with React and Next.js." },
      { name: "FastAPI", desc: "High-performance async Python web framework for ML model serving and APIs." },
      { name: "Next.js", desc: "React framework for building full-stack web applications and portfolios." },
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML Stack",
    icon: "Cpu",
    items: [
      { name: "PyTorch", desc: "Primary deep learning framework for model training and research." },
      { name: "Hugging Face Transformers", desc: "For NLP tasks, fine-tuning LLMs, and accessing pre-trained models." },
      { name: "LangChain / LangGraph", desc: "For building LLM-powered applications and multi-agent systems." },
      { name: "OpenAI API / Gemini", desc: "LLM APIs for production AI features and rapid prototyping." },
      { name: "Scikit-learn", desc: "Classical ML algorithms, preprocessing, and model evaluation." },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Deployment",
    icon: "Server",
    items: [
      { name: "Docker", desc: "Containerizing ML models and applications for consistent deployment." },
      { name: "Kubernetes", desc: "Orchestrating containerized workloads at scale." },
      { name: "AWS SageMaker", desc: "Managed ML platform for training, tuning, and deploying models." },
      { name: "Microsoft Azure", desc: "Cloud platform for hosting applications and ML pipelines." },
      { name: "MLflow", desc: "Experiment tracking, model registry, and deployment lifecycle management." },
    ],
  },
  {
    id: "productivity",
    title: "Productivity & Misc",
    icon: "Wrench",
    items: [
      { name: "Git & GitHub", desc: "Version control and collaboration for all projects." },
      { name: "Notion", desc: "Project planning, research notes, and knowledge management." },
      { name: "Postman", desc: "API testing and documentation for FastAPI and REST services." },
      { name: "Streamlit", desc: "Rapid prototyping of ML demos and interactive data apps." },
    ],
  },
];

export default function UsesPage() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-[#00d4ff]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-32 right-1/4 w-80 h-80 bg-[#7b2ff7]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00d4ff]/30 bg-[#00d4ff]/10 text-[#00d4ff] text-xs font-medium tracking-widest uppercase mb-4">
                <Package size={12} />
                My Setup
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-space-grotesk text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
            >
              <span className="bg-gradient-to-r from-[#00d4ff] via-white to-[#7b2ff7] bg-clip-text text-transparent">
                Uses
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              My preferred tools, hardware, software stack, and development environment —
              everything I use to build AI/ML systems.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Intro ────────────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="relative rounded-2xl border border-[#00d4ff]/20 bg-gradient-to-r from-[#00d4ff]/5 to-[#7b2ff7]/5 p-6 sm:p-8"
        >
          <div className="absolute inset-0 rounded-2xl bg-white/[0.02]" />
          <p className="relative text-white/70 text-base sm:text-lg leading-relaxed">
            This page is inspired by the{" "}
            <span className="text-[#00d4ff] font-medium">/uses</span> trend in the developer
            community. Here&apos;s a comprehensive look at the tools and technologies that power
            my daily workflow as an{" "}
            <span className="text-white font-semibold">AI/ML Engineer</span>.
          </p>
        </motion.div>
      </section>

      {/* ── Categories ───────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="space-y-8"
        >
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon] ?? Package;
            return (
              <motion.div
                key={category.id}
                variants={fadeInUp}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8"
              >
                {/* Section header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#7b2ff7] flex items-center justify-center shadow-[0_0_16px_rgba(0,212,255,0.25)] flex-shrink-0">
                    <IconComponent size={18} className="text-white" />
                  </div>
                  <h2 className="font-space-grotesk text-xl font-bold text-white">
                    {category.title}
                  </h2>
                </div>

                {/* Items grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="bg-white/[0.03] border border-white/8 rounded-xl p-4 hover:bg-white/[0.06] hover:border-[#00d4ff]/20 transition-all duration-200 group"
                    >
                      <p className="text-white font-semibold text-sm mb-1.5 group-hover:text-[#00d4ff] transition-colors duration-200">
                        {item.name}
                      </p>
                      <p className="text-white/50 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* ── Closing note ─────────────────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="text-center"
        >
          <div className="inline-block relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00d4ff]/10 to-[#7b2ff7]/10 blur-xl" />
            <div className="relative rounded-2xl border border-white/10 bg-white/5 px-8 py-6">
              <Globe size={28} className="text-[#00d4ff] mx-auto mb-3" />
              <p className="text-white/70 text-base sm:text-lg italic leading-relaxed max-w-xl">
                &ldquo;This stack evolves constantly — I&apos;m always exploring new tools at the
                frontier of AI engineering.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
