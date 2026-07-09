"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, Tag } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

const articles = [
  {
    id: 1,
    title: "Building Production-Ready AI Agents with LangGraph",
    excerpt:
      "A deep dive into building stateful, multi-agent systems using LangGraph. We cover graph construction, state management, tool integration, and deployment patterns for production workloads.",
    tags: ["LLMs", "Tutorials"],
    readTime: "12 min read",
    date: "Jan 15, 2025",
    featured: true,
  },
  {
    id: 2,
    title: "Fine-Tuning BERT for Custom NLP Tasks",
    excerpt:
      "Step-by-step guide to fine-tuning BERT on domain-specific datasets. Covers tokenization, custom classification heads, training loops, and evaluation metrics.",
    tags: ["NLP", "Tutorials"],
    readTime: "9 min read",
    date: "Dec 28, 2024",
    featured: false,
  },
  {
    id: 3,
    title: "RAG vs Fine-Tuning: When to Use Which",
    excerpt:
      "A practical comparison of Retrieval-Augmented Generation and fine-tuning approaches for LLM customization, with benchmarks and real-world use case analysis.",
    tags: ["LLMs", "Research"],
    readTime: "8 min read",
    date: "Dec 10, 2024",
    featured: false,
  },
  {
    id: 4,
    title: "Computer Vision Pipelines with OpenCV and PyTorch",
    excerpt:
      "Building end-to-end computer vision pipelines from data preprocessing with OpenCV to model training with PyTorch and deployment with FastAPI.",
    tags: ["Computer Vision", "Tutorials"],
    readTime: "11 min read",
    date: "Nov 22, 2024",
    featured: false,
  },
  {
    id: 5,
    title: "MLOps Best Practices: From Experiment to Production",
    excerpt:
      "Practical MLOps patterns covering experiment tracking with MLflow, model versioning, CI/CD pipelines, and serving with Docker and Kubernetes.",
    tags: ["MLOps", "Tutorials"],
    readTime: "14 min read",
    date: "Nov 5, 2024",
    featured: false,
  },
  {
    id: 6,
    title: "Understanding Transformer Attention Mechanisms",
    excerpt:
      "A visual and mathematical breakdown of self-attention, multi-head attention, and positional encoding in transformer architectures.",
    tags: ["NLP", "Research"],
    readTime: "10 min read",
    date: "Oct 18, 2024",
    featured: false,
  },
];

const ALL_TAGS = ["All", "LLMs", "NLP", "Computer Vision", "MLOps", "Tutorials", "Research"];

const tagColors: Record<string, string> = {
  LLMs: "bg-[#00d4ff]/10 text-[#00d4ff] border-[#00d4ff]/20",
  NLP: "bg-[#7b2ff7]/10 text-[#7b2ff7] border-[#7b2ff7]/20",
  "Computer Vision": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  MLOps: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Tutorials: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  Research: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
};

export default function BlogPage() {
  const [activeTag, setActiveTag] = useState("All");

  const filtered =
    activeTag === "All"
      ? articles
      : articles.filter((a) => a.tags.includes(activeTag));

  const featured = filtered.find((a) => a.featured) ?? filtered[0] ?? null;
  const rest = filtered.filter((a) => a.id !== (featured?.id ?? -1));

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00d4ff]/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-80 h-80 bg-[#7b2ff7]/8 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00d4ff]/20 bg-[#00d4ff]/5 text-[#00d4ff] text-xs font-medium tracking-widest uppercase mb-4">
                <Tag size={12} />
                Blog
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-space-grotesk text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
            >
              <span className="bg-gradient-to-r from-[#00d4ff] via-white to-[#7b2ff7] bg-clip-text text-transparent">
                AI/ML Blog
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              Insights, tutorials, and research notes on artificial intelligence
              and machine learning
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Tag Filter ───────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 justify-center"
        >
          {ALL_TAGS.map((tag) => (
            <motion.button
              key={tag}
              variants={scaleIn}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeTag === tag
                  ? "bg-[#00d4ff] text-black border-[#00d4ff] shadow-[0_0_16px_rgba(0,212,255,0.4)]"
                  : "bg-white/5 text-white/60 border-white/10 hover:border-[#00d4ff]/40 hover:text-white"
              }`}
            >
              {tag}
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* ── Featured Article ─────────────────────────────────────────────── */}
      {featured && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#00d4ff]/20 shadow-[0_0_40px_rgba(0,212,255,0.08)] bg-gradient-to-br from-[#1a1a2e] to-[#16213e]">
              {/* Glow accent */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00d4ff]/10 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#7b2ff7]/10 rounded-full blur-[60px] pointer-events-none" />

              <div className="relative p-8 sm:p-12">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="px-3 py-1 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/20 text-[#00d4ff] text-xs font-semibold tracking-wide uppercase">
                    Featured
                  </span>
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-full border text-xs font-medium ${
                        tagColors[tag] ?? "bg-white/5 text-white/50 border-white/10"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="flex items-center gap-1.5 text-white/40 text-xs ml-auto">
                    <Clock size={12} />
                    {featured.readTime}
                  </span>
                </div>

                <h2 className="font-space-grotesk text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                  {featured.title}
                </h2>

                <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-3xl mb-8">
                  {featured.excerpt}
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <span className="text-white/30 text-sm">{featured.date}</span>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] text-white text-sm font-semibold hover:shadow-[0_0_24px_rgba(0,212,255,0.4)] transition-all duration-300 hover:scale-105"
                  >
                    Read Article
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* ── Article Grid ─────────────────────────────────────────────────── */}
      {rest.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {rest.map((article) => (
              <motion.article
                key={article.id}
                variants={scaleIn}
                className="group flex flex-col bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#00d4ff]/40 hover:bg-white/[0.07] transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,212,255,0.06)]"
              >
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-0.5 rounded-full border text-xs font-medium ${
                        tagColors[tag] ?? "bg-white/5 text-white/50 border-white/10"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="font-space-grotesk text-lg font-semibold text-white mb-3 leading-snug group-hover:text-[#00d4ff] transition-colors duration-200">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-white/50 text-sm leading-relaxed flex-1 mb-5">
                  {article.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-white/30 text-xs">
                      <Clock size={11} />
                      {article.readTime}
                    </span>
                    <span className="text-white/20 text-xs">{article.date}</span>
                  </div>
                  <Link
                    href="#"
                    className="text-xs text-[#00d4ff]/70 hover:text-[#00d4ff] font-medium transition-colors duration-200 flex items-center gap-1"
                  >
                    Read
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>
      )}

      {/* ── No results ───────────────────────────────────────────────────── */}
      {filtered.length === 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-center">
          <p className="text-white/30 text-lg">No articles found for this tag.</p>
        </section>
      )}

      {/* ── Coming Soon ──────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-10 text-center"
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00d4ff]/3 to-[#7b2ff7]/3 pointer-events-none" />
          <div className="relative">
            <span className="text-3xl mb-4 block">✍️</span>
            <h3 className="font-space-grotesk text-xl font-semibold text-white/60 mb-2">
              Coming Soon — Articles in Progress
            </h3>
            <p className="text-white/30 text-sm max-w-md mx-auto">
              More in-depth articles on LLMs, computer vision, and MLOps are
              being written. Check back soon or follow on LinkedIn for updates.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
