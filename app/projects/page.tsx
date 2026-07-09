"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ExternalLink, Code2, X, Filter } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { brandGithub } from "@/lib/data";

// ─── Types ───────────────────────────────────────────────────────────────────

type Project = {
  id: number;
  title: string;
  category: string;
  shortDesc: string;
  longDesc: string;
  tags: string[];
  features: string[];
  github: string;
  live?: string;
};

// ─── Data ────────────────────────────────────────────────────────────────────

const projects: Project[] = [
  {
    id: 1,
    title: "Full-Stack AI Agent App",
    category: "Full-Stack",
    shortDesc:
      "End-to-end AI app with LangGraph agent backend using FastAPI and Next.js frontend with CopilotKit CoAgents.",
    longDesc:
      "Built a production-grade multi-agent orchestration system. The backend uses LangGraph for stateful agent workflows with FastAPI exposing data APIs as tools. The Next.js frontend integrates CopilotKit CoAgents for intelligent UI-Agent interaction, enabling real-time streaming responses and dynamic chat experiences.",
    tags: ["LangGraph", "FastAPI", "Next.js", "CopilotKit", "Python"],
    features: [
      "LangGraph stateful agent workflows",
      "FastAPI data APIs as agent tools",
      "CopilotKit CoAgents UI integration",
      "Real-time streaming responses",
      "Multi-agent orchestration",
    ],
    github: "https://github.com/asadishfaq",
  },
  {
    id: 2,
    title: "BERT Text Detection",
    category: "NLP",
    shortDesc:
      "Fine-tuned BERT models to distinguish between AI-generated and human-written text with high accuracy.",
    longDesc:
      "Fine-tuned BERT transformer models on a curated dataset of AI-generated and human-written text samples. Implemented custom classification heads, domain-specific pre-training, and ensemble techniques to achieve robust detection performance across multiple writing styles and domains.",
    tags: ["Python", "Hugging Face", "Transformers", "Streamlit", "BERT"],
    features: [
      "Fine-tuned BERT classification",
      "Custom classification heads",
      "Streamlit demo interface",
      "Multi-domain evaluation",
      "Ensemble model techniques",
    ],
    github: "https://github.com/asadishfaq",
  },
  {
    id: 3,
    title: "Research PDF Bot",
    category: "GenAI",
    shortDesc:
      "AI chatbot for interactive research paper exploration with PDF uploads, precise Q&A, and citation support.",
    longDesc:
      "Built a RAG-powered chatbot that ingests academic PDFs and answers questions with cited sources. Uses LangChain for orchestration, Google Gemini as the LLM backbone, Chroma for vector storage, and Gradio for the interactive UI. Supports multi-document ingestion and generates formatted PDF reports.",
    tags: ["Python", "LangChain", "Google Gemini", "Chroma", "Gradio", "FPDF"],
    features: [
      "PDF ingestion and chunking",
      "RAG with Chroma vector store",
      "Google Gemini LLM backbone",
      "Cited source responses",
      "PDF report generation",
    ],
    github: "https://github.com/asadishfaq",
  },
  {
    id: 4,
    title: "Traffic Sign Recognition",
    category: "Vision",
    shortDesc:
      "Traffic sign recognition using HOG feature extraction and SVM classification with OpenCV preprocessing.",
    longDesc:
      "Developed a robust traffic sign recognition system using classical computer vision techniques. Implemented Histogram of Oriented Gradients (HOG) for feature extraction and Support Vector Machine (SVM) for classification. Includes an OpenCV preprocessing pipeline for image normalization and augmentation.",
    tags: ["Python", "Scikit-learn", "OpenCV", "HOG", "SVM"],
    features: [
      "HOG feature extraction",
      "SVM classification",
      "OpenCV preprocessing pipeline",
      "Image normalization",
      "Real-time inference demo",
    ],
    github: "https://github.com/asadishfaq",
  },
  {
    id: 5,
    title: "Movie Analytics Dashboard",
    category: "Analytics",
    shortDesc:
      "Interactive dashboard for exploring movie datasets with dynamic search, filters, and rich visualizations.",
    longDesc:
      "Developed an interactive analytics dashboard for exploring large movie datasets. Features dynamic search and filtering, rich Plotly Express visualizations including scatter plots, histograms, and heatmaps, and a Streamlit interface for seamless user interaction. Supports CSV upload for custom datasets.",
    tags: ["Python", "Pandas", "Streamlit", "Plotly Express"],
    features: [
      "Dynamic search and filtering",
      "Plotly Express visualizations",
      "Streamlit interactive UI",
      "CSV upload support",
      "Statistical summaries",
    ],
    github: "https://github.com/asadishfaq",
  },
];

const CATEGORIES = ["All", "GenAI", "NLP", "Vision", "Analytics", "Full-Stack"];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const categoryBadgeStyle: Record<string, string> = {
  GenAI: "bg-[#00d4ff]/10 text-[#00d4ff] border-[#00d4ff]/30",
  NLP: "bg-[#7b2ff7]/10 text-[#a855f7] border-[#7b2ff7]/30",
  Vision: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Analytics: "bg-orange-500/10 text-orange-400 border-orange-500/30",
  "Full-Stack": "bg-rose-500/10 text-rose-400 border-rose-500/30",
};

const categoryTabStyle: Record<string, string> = {
  GenAI: "from-[#00d4ff] to-[#00d4ff]",
  NLP: "from-[#7b2ff7] to-[#a855f7]",
  Vision: "from-emerald-500 to-emerald-400",
  Analytics: "from-orange-500 to-orange-400",
  "Full-Stack": "from-rose-500 to-rose-400",
  All: "from-[#00d4ff] to-[#7b2ff7]",
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* ── Hero ── */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#00d4ff]/10 blur-[120px]"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-20 right-1/4 w-[400px] h-[400px] rounded-full bg-[#7b2ff7]/10 blur-[100px]"
          />
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00d4ff]/20 bg-[#00d4ff]/5 text-[#00d4ff] text-sm font-medium mb-4">
                <Filter size={14} />
                Projects Gallery
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-space-grotesk text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
            >
              Building{" "}
              <span className="bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] bg-clip-text text-transparent">
                AI/ML Systems
              </span>
              <br />
              That Matter
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed"
            >
              A curated collection of AI, machine learning, and full-stack
              engineering projects — from LLM-powered agents to computer vision
              pipelines and interactive analytics dashboards.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-6 pt-2">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#00d4ff]">5+</div>
                <div className="text-xs text-white/40 mt-0.5">Projects</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <div className="text-2xl font-bold text-[#7b2ff7]">6</div>
                <div className="text-xs text-white/40 mt-0.5">Categories</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <div className="text-2xl font-bold text-[#00d4ff]">20+</div>
                <div className="text-xs text-white/40 mt-0.5">Technologies</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Filter Tabs ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-2 justify-center"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <motion.button
                  key={cat}
                  variants={fadeInUp}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                    isActive
                      ? `bg-gradient-to-r ${categoryTabStyle[cat] ?? "from-[#00d4ff] to-[#7b2ff7]"} text-white border-transparent shadow-[0_0_16px_rgba(0,212,255,0.25)]`
                      : "bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/20"
                  }`}
                >
                  {cat}
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Projects Grid ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  variants={scaleIn}
                  onClick={() => setSelectedProject(project)}
                  className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 cursor-pointer hover:border-[#00d4ff]/40 hover:bg-white/[0.07] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.08)] flex flex-col gap-4"
                >
                  {/* Category Badge */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                        categoryBadgeStyle[project.category] ??
                        "bg-white/10 text-white/60 border-white/20"
                      }`}
                    >
                      {project.category}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/30 group-hover:text-[#00d4ff] group-hover:border-[#00d4ff]/30 transition-all duration-300">
                      <ExternalLink size={14} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-space-grotesk text-lg font-semibold text-white group-hover:text-[#00d4ff] transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/50 text-sm leading-relaxed flex-1">
                    {project.shortDesc}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-white/40 text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-white/30 text-xs">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* GitHub Link */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-xs text-white/40 hover:text-[#00d4ff] transition-colors duration-200 mt-auto pt-2 border-t border-white/5"
                  >
                    <Code2 size={13} />
                    View on GitHub
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-white/30">
              No projects in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* ── Modal Overlay ── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              key="modal-panel"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[#1a1a2e] border border-white/10 rounded-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto shadow-[0_0_60px_rgba(0,212,255,0.1)]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/20 transition-all duration-200"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>

              <div className="p-8 space-y-6">
                {/* Header */}
                <div className="space-y-3 pr-8">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                      categoryBadgeStyle[selectedProject.category] ??
                      "bg-white/10 text-white/60 border-white/20"
                    }`}
                  >
                    {selectedProject.category}
                  </span>
                  <h2 className="font-space-grotesk text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h2>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-[#00d4ff]/30 via-[#7b2ff7]/30 to-transparent" />

                {/* Long Description */}
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest">
                    Overview
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {selectedProject.longDesc}
                  </p>
                </div>

                {/* Key Features */}
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-white/60"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00d4ff] flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/60 text-sm hover:border-[#00d4ff]/30 hover:text-[#00d4ff] transition-colors duration-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm font-medium hover:text-white hover:border-[#00d4ff]/40 hover:bg-white/10 transition-all duration-300"
                  >
                    <Code2 size={15} />
                    GitHub
                  </a>
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] text-white text-sm font-medium hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300"
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
