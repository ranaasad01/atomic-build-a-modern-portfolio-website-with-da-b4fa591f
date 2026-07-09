"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Code2 as Github, Briefcase as Linkedin, Mail, ExternalLink, ChevronRight, Award, Trophy, Star, Code, Brain, Cpu, Globe, Server, Layers, ArrowRight, CheckCircle } from 'lucide-react';
import { useTranslations } from "next-intl";
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { brandName, brandTagline, brandEmail, brandGithub, brandLinkedin } from "@/lib/data";

// ─── Data ────────────────────────────────────────────────────────────────────

const projects = [
  {
    id: 1,
    title: "LangGraph AI Agent App",
    description: "A multi-agent orchestration system built with LangGraph and LangChain. Features autonomous task planning, tool use, memory management, and real-time streaming responses for complex reasoning workflows.",
    tags: ["LangGraph", "LangChain", "OpenAI", "FastAPI", "Python", "Streaming"],
    category: "GenAI",
    image: "https://towardsdatascience.com/wp-content/uploads/2022/06/1fOdb7SbBeMyWcHfTuVyeQA.png",
    github: "https://github.com/asadishfaq",
    featured: true,
  },
  {
    id: 2,
    title: "BERT Text Detection",
    description: "Fine-tuned BERT model for detecting AI-generated vs human-written text. Achieves 94.2% accuracy on benchmark datasets using custom classification heads and domain-specific pre-training.",
    tags: ["BERT", "HuggingFace", "PyTorch", "NLP", "Transformers", "Scikit-learn"],
    category: "NLP",
    image: "https://media.licdn.com/dms/image/v2/C5112AQGRtMdzyKAzsw/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1587196159059?e=2147483647&v=beta&t=T7JEvmCP1BXXCiabsLpU0dmsVB4gLT8Mhl6hddmleX0",
    github: "https://github.com/asadishfaq",
    featured: true,
  },
  {
    id: 3,
    title: "Research PDF Bot",
    description: "RAG-powered chatbot that ingests academic PDFs and answers questions with cited sources. Built with LlamaIndex, Pinecone vector store, and a React frontend for seamless research workflows.",
    tags: ["RAG", "LlamaIndex", "Pinecone", "OpenAI", "React", "FastAPI"],
    category: "GenAI",
    image: "https://www-sygic.akamaized.net/content/13-what-is/0-sign-recognition/traffic-sign-recognition.png",
    github: "https://github.com/asadishfaq",
    featured: false,
  },
  {
    id: 4,
    title: "Traffic Sign Recognition",
    description: "Deep CNN trained on GTSRB dataset achieving 98.7% test accuracy. Includes data augmentation pipeline, model interpretability via Grad-CAM, and a real-time inference demo.",
    tags: ["CNN", "PyTorch", "Computer Vision", "Grad-CAM", "OpenCV", "GTSRB"],
    category: "Deep Learning",
    image: "https://i.postimg.cc/15qvTdG4/task-23-c.jpg",
    github: "https://github.com/asadishfaq",
    featured: false,
  },
  {
    id: 5,
    title: "Movie Analytics Dashboard",
    description: "Interactive analytics platform processing 50K+ movie records. Features sentiment analysis on reviews, box office trend forecasting with LSTM, and a Plotly Dash visualization layer.",
    tags: ["Python", "Pandas", "LSTM", "Plotly Dash", "Sentiment Analysis", "SQL"],
    category: "Data Science",
    image: "https://ischool.syracuse.edu/wp-content/uploads/what-is-machine-learning.png",
    github: "https://github.com/asadishfaq",
    featured: false,
  },
];

const skillCategories = [
  {
    id: "ml",
    label: "Machine Learning",
    icon: Brain,
    color: "#00d4ff",
    skills: ["Scikit-learn", "XGBoost", "LightGBM", "Random Forest", "SVM", "K-Means", "PCA", "Feature Engineering"],
  },
  {
    id: "dl",
    label: "Deep Learning",
    icon: Cpu,
    color: "#7b2ff7",
    skills: ["PyTorch", "TensorFlow", "Keras", "CNN", "RNN", "LSTM", "Transformers", "Grad-CAM"],
  },
  {
    id: "genai",
    label: "Generative AI",
    icon: Layers,
    color: "#00d4ff",
    skills: ["LangChain", "LangGraph", "LlamaIndex", "OpenAI API", "RAG", "Vector DBs", "Pinecone", "Prompt Engineering"],
  },
  {
    id: "nlp",
    label: "NLP",
    icon: Star,
    color: "#7b2ff7",
    skills: ["BERT", "GPT", "HuggingFace", "spaCy", "NLTK", "Text Classification", "NER", "Embeddings"],
  },
  {
    id: "backend",
    label: "Backend",
    icon: Server,
    color: "#00d4ff",
    skills: ["FastAPI", "Django", "Flask", "REST APIs", "PostgreSQL", "MongoDB", "Redis", "WebSockets"],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: Globe,
    color: "#7b2ff7",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Plotly Dash", "Streamlit", "HTML5", "CSS3"],
  },
  {
    id: "deployment",
    label: "Deployment",
    icon: Code,
    color: "#00d4ff",
    skills: ["Docker", "AWS", "GCP", "GitHub Actions", "CI/CD", "Nginx", "Linux", "Vercel"],
  },
];

const achievements = [
  {
    id: 1,
    icon: Trophy,
    title: "1st Place — National AI Hackathon",
    org: "NUST Islamabad",
    year: "2023",
    description: "Won first place among 120+ teams by building a real-time crop disease detection system using computer vision and edge deployment.",
    color: "#f59e0b",
  },
  {
    id: 2,
    icon: Award,
    title: "Top 5% — Codeforces Competitive Programming",
    org: "Codeforces Global",
    year: "2022–2024",
    description: "Achieved Expert rating (1600+) through consistent performance in algorithmic problem solving and data structures contests.",
    color: "#00d4ff",
  },
  {
    id: 3,
    icon: Star,
    title: "ACM Chapter Lead",
    org: "IUB ACM Student Chapter",
    year: "2022–2023",
    description: "Led a 40-member chapter, organized 8 workshops on ML and competitive programming, and grew membership by 60% in one academic year.",
    color: "#7b2ff7",
  },
  {
    id: 4,
    icon: Trophy,
    title: "2nd Place — IUB Idea Incubator",
    org: "Islamia University Bahawalpur",
    year: "2023",
    description: "Pitched an AI-powered academic assistant to a panel of industry judges, securing runner-up position and seed funding consideration.",
    color: "#10b981",
  },
  {
    id: 5,
    icon: Award,
    title: "Dean's Honor List",
    org: "IUB Faculty of Computing",
    year: "2021–2024",
    description: "Maintained CGPA of 3.42/4.0 across all semesters, earning recognition on the Dean's Honor List for academic excellence.",
    color: "#f59e0b",
  },
];

const categoryColors: Record<string, string> = {
  GenAI: "#00d4ff",
  NLP: "#7b2ff7",
  "Deep Learning": "#10b981",
  "Data Science": "#f59e0b",
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: string }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00d4ff]/20 bg-[#00d4ff]/5 mb-4"
      data-atomic-id="a1mkqtif">
      <span
        className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse"
        data-atomic-id="a1s8o8c9" />
      <span
        className="text-xs font-medium text-[#00d4ff] tracking-widest uppercase"
        data-atomic-id="a1tj9ugr">{children}</span>
    </div>
  );
}

function SkillBadge({ skill, color, index }: { skill: string; color: string; index: number }) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.span
      initial={shouldReduce ? false : { opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      whileHover={shouldReduce ? {} : { scale: 1.08, y: -2 }}
      className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-default"
      style={{
        borderColor: `${color}30`,
        backgroundColor: `${color}08`,
        color: color === "#00d4ff" ? "#00d4ff" : color === "#7b2ff7" ? "#a78bfa" : "#ffffff99",
      }}
    >
      {skill}
    </motion.span>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const shouldReduce = useReducedMotion();
  const catColor = categoryColors[project.category] ?? "#00d4ff";

  return (
    <motion.div
      variants={scaleIn}
      whileHover={shouldReduce ? {} : { y: -6, scale: 1.01 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`relative group rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.04] to-transparent overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.3),0_16px_40px_-12px_rgba(0,0,0,0.5)] ${project.featured ? "md:col-span-1" : ""}`}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden" data-atomic-id="a1l57wls">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
          data-atomic-id="a15od71" />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/40 to-transparent"
          data-atomic-id="a173311" />
        <span
          className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider"
          style={{ backgroundColor: `${catColor}20`, color: catColor, border: `1px solid ${catColor}40` }}
          data-atomic-id="a14sr3fq">
          {project.category}
        </span>
      </div>
      {/* Content */}
      <div className="p-5 space-y-3" data-atomic-id="a1l81kus">
        <h3
          className="font-space-grotesk font-semibold text-white text-lg leading-snug group-hover:text-[#00d4ff] transition-colors duration-200"
          data-atomic-id="awqd7wv">
          {project.title}
        </h3>
        <p
          className="text-white/50 text-sm leading-relaxed line-clamp-3"
          data-atomic-id="av4jmee">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1" data-atomic-id="aetnvz1">
          {project.tags.slice(0, 4).map((tag, __atomicIdx) => (<span
            key={tag}
            className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/5 text-white/40 border border-white/8"
            data-atomic-id="a1g9vhfe"
            data-atomic-instance={__atomicIdx}>
            {tag}
          </span>))}
          {project.tags.length > 4 && (
            <span
              className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/5 text-white/30 border border-white/8"
              data-atomic-id="a9dbtdp">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Link */}
        <div className="pt-2 flex items-center gap-3" data-atomic-id="a1ncwsx4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-[#00d4ff] transition-colors duration-200"
            data-atomic-id="a1n9ygfd">
            <Github size={13} />
            View Code
          </a>
        </div>
      </div>
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${catColor}20` }}
        data-atomic-id="a11x7iin" />
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const shouldReduce = useReducedMotion();
  const [activeSkillTab, setActiveSkillTab] = useState("ml");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);

  const activeCategory = skillCategories.find((c) => c.id === activeSkillTab) ?? skillCategories[0];

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setContactForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormSent(true);
    setContactForm({ name: "", email: "", message: "" });
  }

  return (
    <main
      className="relative bg-[#0f0f0f] text-white overflow-x-hidden"
      data-atomic-id="a1bsjte1">
      {/* Global mesh glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        data-atomic-id="a1ld10fg">
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[#00d4ff]/4 blur-[120px]"
          data-atomic-id="aj0u8fj" />
        <div
          className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-[#7b2ff7]/5 blur-[100px]"
          data-atomic-id="aj292k1" />
        <div
          className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-[#00d4ff]/3 blur-[90px]"
          data-atomic-id="aj3nwoj" />
      </div>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative z-10 min-h-screen flex items-center pt-16"
        data-atomic-id="a12gifpe">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24"
          data-atomic-id="awkld4j">
          <div
            className="grid lg:grid-cols-2 gap-16 items-center"
            data-atomic-id="a16qo6c6">
            {/* Left */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.div variants={fadeInUp}>
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00d4ff]/20 bg-[#00d4ff]/5 mb-6"
                  data-atomic-id="a1wo5gg1">
                  <span
                    className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse"
                    data-atomic-id="a1w2kwyb" />
                  <span
                    className="text-xs font-medium text-[#00d4ff] tracking-widest uppercase"
                    data-atomic-id="a1xd6j2t"
                    style={{
                      color: "#ef4444"
                    }}>Available for opportunities</span>
                </div>
                <h1
                  className="font-space-grotesk font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-balance"
                  data-atomic-id="a22yfnd">
                  <span className="text-white" data-atomic-id="a7i2cid">Muhammad</span>
                  <br data-atomic-id="a1csovll" />
                  <span className="text-white" data-atomic-id="aa39krd">Asad</span>{" "}
                  <span
                    className="bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] bg-clip-text text-transparent"
                    data-atomic-id="ac15zy4">Ishfaq</span>
                </h1>
              </motion.div>

              <motion.div variants={fadeInUp} className="space-y-4">
                <p
                  className="text-xl sm:text-2xl font-space-grotesk font-medium text-white/70"
                  data-atomic-id="a1mrt64w">
                  AI / ML Engineer
                </p>
                <p
                  className="text-white/50 text-base leading-relaxed max-w-lg"
                  data-atomic-id="a1mrt7te">
                  Building intelligent systems at the intersection of machine learning, generative AI, and scalable software engineering. Currently shipping production AI at Datics AI.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] text-white font-semibold text-sm hover:shadow-[0_0_32px_rgba(0,212,255,0.4)] transition-all duration-300 hover:scale-105"
                  data-atomic-id="akmdmrn"
                  style={{
                    backgroundColor: "#f97316"
                  }}>
                  View Projects
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-white/80 font-semibold text-sm hover:border-[#00d4ff]/40 hover:text-white hover:bg-white/5 transition-all duration-300"
                  data-atomic-id="akmdog5">
                  Contact Me
                </a>
              </motion.div>

              {/* Social links */}
              <motion.div variants={fadeInUp} className="flex items-center gap-4 pt-2">
                <a
                  href={brandGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00d4ff] hover:border-[#00d4ff]/30 hover:bg-[#00d4ff]/5 transition-all duration-200"
                  data-atomic-id="afcmm13">
                  <Github size={18} />
                </a>
                <a
                  href={brandLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00d4ff] hover:border-[#00d4ff]/30 hover:bg-[#00d4ff]/5 transition-all duration-200"
                  data-atomic-id="afcmnpl">
                  <Linkedin size={18} />
                </a>
                <a
                  href={`mailto:${brandEmail}`}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00d4ff] hover:border-[#00d4ff]/30 hover:bg-[#00d4ff]/5 transition-all duration-200"
                  data-atomic-id="afcmpe3">
                  <Mail size={18} />
                </a>
                <div
                  className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent"
                  data-atomic-id="aous68f" />
                <span className="text-xs text-white/30 font-mono" data-atomic-id="a146ifhc">asadishfaq@example.com</span>
              </motion.div>
            </motion.div>

            {/* Right — visual card */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              className="relative hidden lg:flex items-center justify-center"
            >
              <div className="relative w-full max-w-md" data-atomic-id="a1qkc6ma">
                {/* Glow ring */}
                <div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#00d4ff]/20 to-[#7b2ff7]/20 blur-2xl scale-110"
                  data-atomic-id="ajahqx3" />

                {/* Card */}
                <div
                  className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
                  data-atomic-id="ajdbf63">
                  {/* Avatar placeholder */}
                  <div
                    className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#00d4ff] to-[#7b2ff7] flex items-center justify-center text-3xl font-bold text-white font-space-grotesk mb-6 shadow-[0_0_32px_rgba(0,212,255,0.3)]"
                    data-atomic-id="aqsmzu8">
                    MA
                  </div>

                  <h2
                    className="font-space-grotesk font-bold text-xl text-white mb-1"
                    data-atomic-id="a1xowcp5">Muhammad Asad Ishfaq</h2>
                  <p
                    className="text-[#00d4ff] text-sm font-medium mb-4"
                    data-atomic-id="a1uoocld">Associate Software Engineer (AI) at Datics AI</p>

                  <div className="space-y-2 mb-6" data-atomic-id="aqwvi7q">
                    {[
                      { label: "Education", value: "BS AI — IUB (CGPA 3.42)" },
                      { label: "Specialization", value: "GenAI, NLP, Deep Learning" },
                      { label: "Location", value: "Pakistan" },
                    ].map((item, __atomicIdx) => (<div
                      key={item.label}
                      className="flex items-start gap-2 text-sm"
                      data-atomic-id="aihzvz8"
                      data-atomic-instance={__atomicIdx}>
                      <CheckCircle size={14} className="text-[#00d4ff] mt-0.5 shrink-0" />
                      <span
                        className="text-white/40"
                        data-atomic-id="aggyraw"
                        data-atomic-instance={__atomicIdx}>{item.label}:</span>
                      <span
                        className="text-white/70"
                        data-atomic-id="ahrkdfe"
                        data-atomic-instance={__atomicIdx}>{item.value}</span>
                    </div>))}
                  </div>

                  {/* Mini stat row */}
                  <div
                    className="grid grid-cols-3 gap-3 pt-4 border-t border-white/8"
                    data-atomic-id="auv131d">
                    {[
                      { num: "5+", label: "Projects" },
                      { num: "3+", label: "Awards" },
                      { num: "1yr+", label: "Industry" },
                    ].map((stat, __atomicIdx) => (<div
                      key={stat.label}
                      className="text-center"
                      data-atomic-id="awfxomn"
                      data-atomic-instance={__atomicIdx}>
                      <div
                        className="font-space-grotesk font-bold text-lg text-[#00d4ff]"
                        data-atomic-id="asujwsy"
                        data-atomic-instance={__atomicIdx}>{stat.num}</div>
                      <div
                        className="text-[11px] text-white/30"
                        data-atomic-id="asvyqxg"
                        data-atomic-instance={__atomicIdx}>{stat.label}</div>
                    </div>))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section
        id="about"
        className="relative z-10 py-24 md:py-32"
        data-atomic-id="a122ig19">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          data-atomic-id="a1ou0072">
          <div
            className="grid lg:grid-cols-2 gap-16 items-center"
            data-atomic-id="a1o8zgxt">
            {/* Left — bio */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <SectionLabel>About Me</SectionLabel>
                <h2
                  className="font-space-grotesk font-bold text-4xl sm:text-5xl text-white tracking-tight text-balance"
                  data-atomic-id="amq84dh">
                  Turning data into{" "}
                  <span
                    className="bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] bg-clip-text text-transparent"
                    data-atomic-id="a7ckeaq">
                    intelligent systems
                  </span>
                </h2>
              </motion.div>

              <motion.div variants={fadeInUp} className="space-y-4 text-white/55 leading-relaxed">
                <p data-atomic-id="a140xt97">
                  I am an AI/ML Engineer with a passion for building systems that learn, reason, and adapt. My work spans the full spectrum from classical machine learning pipelines to cutting-edge large language model applications.
                </p>
                <p data-atomic-id="a140xuxp">
                  At Datics AI, I design and ship production-grade AI features, working closely with cross-functional teams to translate research into real-world impact. I thrive at the intersection of rigorous engineering and creative problem-solving.
                </p>
                <p data-atomic-id="a140xwm7">
                  Outside of work, I compete in algorithmic programming contests, lead community initiatives through ACM, and contribute to open-source ML tooling.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 text-[#00d4ff] text-sm font-medium hover:gap-3 transition-all duration-200"
                  data-atomic-id="a1vi9vy">
                  Get in touch <ChevronRight size={16} />
                </a>
              </motion.div>
            </motion.div>

            {/* Right — education + quick facts */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-4"
            >
              {/* Education card */}
              <motion.div
                variants={scaleIn}
                className="rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.05] to-transparent p-6 shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
              >
                <div className="flex items-start gap-4" data-atomic-id="a1w2tn9u">
                  <div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00d4ff]/20 to-[#7b2ff7]/20 border border-[#00d4ff]/20 flex items-center justify-center shrink-0"
                    data-atomic-id="a1up9nv9">
                    <Award size={20} className="text-[#00d4ff]" />
                  </div>
                  <div data-atomic-id="a1uqohzr">
                    <h3
                      className="font-space-grotesk font-semibold text-white text-base mb-1"
                      data-atomic-id="a1lwqziq">BS Artificial Intelligence</h3>
                    <p className="text-[#00d4ff] text-sm font-medium" data-atomic-id="a1jkdr61">Islamia University of Bahawalpur (IUB)</p>
                    <p className="text-white/40 text-sm mt-1" data-atomic-id="a1jkdsuj">CGPA: 3.42 / 4.0 — Dean's Honor List</p>
                    <p className="text-white/30 text-xs mt-1" data-atomic-id="a1jkduj1">2020 – 2024</p>
                  </div>
                </div>
              </motion.div>

              {/* Experience card */}
              <motion.div
                variants={scaleIn}
                className="rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.05] to-transparent p-6 shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
              >
                <div className="flex items-start gap-4" data-atomic-id="aalgpzq">
                  <div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7b2ff7]/20 to-[#00d4ff]/20 border border-[#7b2ff7]/20 flex items-center justify-center shrink-0"
                    data-atomic-id="aha747t">
                    <Cpu size={20} className="text-[#7b2ff7]" />
                  </div>
                  <div data-atomic-id="ahblycb">
                    <h3
                      className="font-space-grotesk font-semibold text-white text-base mb-1"
                      data-atomic-id="a13ncfh2">Associate Software Engineer (AI)</h3>
                    <p
                      className="text-[#7b2ff7] text-sm font-medium"
                      style={{ color: "#a78bfa" }}
                      data-atomic-id="a1pgxbgt">Datics AI</p>
                    <p className="text-white/40 text-sm mt-1" data-atomic-id="a1pgxd5b">Building production AI features, LLM integrations, and ML pipelines</p>
                    <p className="text-white/30 text-xs mt-1" data-atomic-id="a1pgxett">2024 – Present</p>
                  </div>
                </div>
              </motion.div>

              {/* Quick stats */}
              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4">
                {[
                  { num: "5+", label: "AI Projects Shipped", color: "#00d4ff" },
                  { num: "3+", label: "Hackathon Awards", color: "#7b2ff7" },
                  { num: "1600+", label: "Codeforces Rating", color: "#10b981" },
                  { num: "40+", label: "ACM Members Led", color: "#f59e0b" },
                ].map((stat, __atomicIdx) => (<div
                  key={stat.label}
                  className="rounded-xl border border-white/8 bg-white/[0.03] p-4 text-center"
                  data-atomic-id="a1ibliek"
                  data-atomic-instance={__atomicIdx}>
                  <div
                    className="font-space-grotesk font-bold text-2xl mb-1"
                    style={{ color: stat.color }}
                    data-atomic-id="a1qjebe7"
                    data-atomic-instance={__atomicIdx}>
                    {stat.num}
                  </div>
                  <div
                    className="text-white/40 text-xs leading-tight"
                    data-atomic-id="a1qkt5ip"
                    data-atomic-instance={__atomicIdx}>{stat.label}</div>
                </div>))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* ── EXPERIENCE ───────────────────────────────────────────────────── */}
      <section
        id="experience"
        className="relative z-10 py-24 md:py-32 bg-gradient-to-b from-transparent via-[#1a1a2e]/30 to-transparent"
        data-atomic-id="apah4mp">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          data-atomic-id="a3cn2wy">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-12"
          >
            <motion.div variants={fadeInUp} className="text-center space-y-4">
              <SectionLabel>Experience</SectionLabel>
              <h2
                className="font-space-grotesk font-bold text-4xl sm:text-5xl text-white tracking-tight"
                data-atomic-id="afti5lw">
                Where I have worked
              </h2>
              <p
                className="text-white/40 max-w-xl mx-auto leading-relaxed"
                data-atomic-id="a1g4z6kc">
                Professional experience building AI-powered products in fast-paced engineering environments.
              </p>
            </motion.div>

            {/* Timeline */}
            <div className="relative max-w-3xl mx-auto" data-atomic-id="a18fniy4">
              {/* Line */}
              <div
                className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00d4ff]/40 via-[#7b2ff7]/30 to-transparent"
                data-atomic-id="a12dlu29" />

              <motion.div variants={fadeInUp} className="relative pl-16">
                {/* Dot */}
                <div
                  className="absolute left-4 top-6 w-4 h-4 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#7b2ff7] shadow-[0_0_12px_rgba(0,212,255,0.5)] -translate-x-1/2"
                  data-atomic-id="a1t5ztg8" />

                <div
                  className="rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.05] to-transparent p-8 shadow-[0_4px_24px_rgba(0,0,0,0.3)]"
                  data-atomic-id="a1t7enkq">
                  <div
                    className="flex flex-wrap items-start justify-between gap-4 mb-6"
                    data-atomic-id="akkaiu5">
                    <div data-atomic-id="a14tn7cw">
                      <h3
                        className="font-space-grotesk font-bold text-xl text-white mb-1"
                        data-atomic-id="ayl53zv">Associate Software Engineer (AI)</h3>
                      <p className="text-[#00d4ff] font-medium" data-atomic-id="abt69qq">Datics AI</p>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-medium bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/20"
                      data-atomic-id="a1xx62r5">
                      2024 – Present
                    </span>
                  </div>

                  <ul className="space-y-3" data-atomic-id="a4xgarh">
                    {[
                      "Designed and deployed multi-agent LLM pipelines using LangGraph and LangChain, reducing manual workflow time by 40%.",
                      "Built RAG-based document intelligence features with Pinecone vector store and OpenAI embeddings for enterprise clients.",
                      "Developed and fine-tuned NLP models (BERT, GPT variants) for text classification and information extraction tasks.",
                      "Collaborated with product and design teams to ship AI features end-to-end, from research prototype to production FastAPI service.",
                      "Maintained CI/CD pipelines and Docker-based deployment infrastructure on AWS for ML model serving.",
                    ].map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-white/55 text-sm leading-relaxed"
                        data-atomic-id="a19919nj"
                        data-atomic-instance={i}>
                        <ChevronRight size={14} className="text-[#00d4ff] mt-0.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div
                    className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-white/8"
                    data-atomic-id="akn4735">
                    {["LangGraph", "LangChain", "FastAPI", "PyTorch", "OpenAI", "Pinecone", "Docker", "AWS"].map((tag, __atomicIdx) => (<span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/5 text-white/40 border border-white/8"
                      data-atomic-id="a8ljxa6"
                      data-atomic-instance={__atomicIdx}>
                      {tag}
                    </span>))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* ── PROJECTS ─────────────────────────────────────────────────────── */}
      <section
        id="projects"
        className="relative z-10 py-24 md:py-32"
        data-atomic-id="acift85">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          data-atomic-id="agwe7ly">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-12"
          >
            <motion.div variants={fadeInUp} className="text-center space-y-4">
              <SectionLabel>Projects</SectionLabel>
              <h2
                className="font-space-grotesk font-bold text-4xl sm:text-5xl text-white tracking-tight"
                data-atomic-id="azanhbc">
                Things I have built
              </h2>
              <p
                className="text-white/40 max-w-xl mx-auto leading-relaxed"
                data-atomic-id="a1849reo">
                A selection of AI, ML, and software engineering projects spanning generative AI, NLP, computer vision, and data science.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <a
                href={brandGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-white/70 text-sm font-medium hover:border-[#00d4ff]/40 hover:text-[#00d4ff] hover:bg-[#00d4ff]/5 transition-all duration-300"
                data-atomic-id="a12uinap">
                <Github size={16} />
                View all on GitHub
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      <section
        id="skills"
        className="relative z-10 py-24 md:py-32 bg-gradient-to-b from-transparent via-[#16213e]/20 to-transparent"
        data-atomic-id="awsv07k">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          data-atomic-id="a11bmabl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-12"
          >
            <motion.div variants={fadeInUp} className="text-center space-y-4">
              <SectionLabel>Skills</SectionLabel>
              <h2
                className="font-space-grotesk font-bold text-4xl sm:text-5xl text-white tracking-tight"
                data-atomic-id="a16ggbvn">
                My tech stack
              </h2>
              <p
                className="text-white/40 max-w-xl mx-auto leading-relaxed"
                data-atomic-id="a7qs6l7">
                Tools, frameworks, and technologies I use to build intelligent, scalable systems.
              </p>
            </motion.div>

            {/* Tab bar */}
            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-2">
              {skillCategories.map((cat, __atomicIdx) => {
                const Icon = cat.icon;
                const isActive = activeSkillTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveSkillTab(cat.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${
                      isActive
                        ? "border-[#00d4ff]/40 bg-[#00d4ff]/10 text-[#00d4ff] shadow-[0_0_16px_rgba(0,212,255,0.15)]"
                        : "border-white/10 bg-white/[0.03] text-white/50 hover:text-white/80 hover:border-white/20"
                    }`}
                    data-atomic-id="atoxj0t"
                    data-atomic-instance={__atomicIdx}>
                    <Icon size={14} />
                    {cat.label}
                  </button>
                );
              })}
            </motion.div>

            {/* Skill badges */}
            <motion.div
              key={activeSkillTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.04] to-transparent p-8 shadow-[0_4px_24px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-center gap-3 mb-6" data-atomic-id="a7it5w2">
                {activeCategory && (
                  <>
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${activeCategory.color}15`, border: `1px solid ${activeCategory.color}30` }}
                      data-atomic-id="a19240ys">
                      <activeCategory.icon size={18} style={{ color: activeCategory.color }} />
                    </div>
                    <h3
                      className="font-space-grotesk font-semibold text-white text-lg"
                      data-atomic-id="akqlbcu">{activeCategory.label}</h3>
                  </>
                )}
              </div>
              <div className="flex flex-wrap gap-2.5" data-atomic-id="a7k800k">
                {(activeCategory?.skills ?? []).map((skill, i) => (
                  <SkillBadge key={skill} skill={skill} color={activeCategory?.color ?? "#00d4ff"} index={i} />
                ))}
              </div>
            </motion.div>

            {/* All categories overview */}
            <motion.div variants={staggerContainer} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {skillCategories.map((cat, __atomicIdx) => {
                const Icon = cat.icon;
                return (
                  <motion.button
                    key={cat.id}
                    variants={scaleIn}
                    whileHover={shouldReduce ? {} : { scale: 1.03, y: -3 }}
                    onClick={() => setActiveSkillTab(cat.id)}
                    className="rounded-xl border border-white/8 bg-white/[0.03] p-4 text-left hover:border-white/15 transition-all duration-200 group"
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                      style={{ backgroundColor: `${cat.color}12`, border: `1px solid ${cat.color}25` }}
                      data-atomic-id="a1wfscv9"
                      data-atomic-instance={__atomicIdx}>
                      <Icon size={15} style={{ color: cat.color }} />
                    </div>
                    <div
                      className="font-medium text-white/70 text-sm group-hover:text-white transition-colors"
                      data-atomic-id="a1wh76zr"
                      data-atomic-instance={__atomicIdx}>{cat.label}</div>
                    <div
                      className="text-white/30 text-xs mt-0.5"
                      data-atomic-id="a1wim149"
                      data-atomic-instance={__atomicIdx}>{cat.skills.length} tools</div>
                  </motion.button>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>
      {/* ── ACHIEVEMENTS ─────────────────────────────────────────────────── */}
      <section
        id="achievements"
        className="relative z-10 py-24 md:py-32"
        data-atomic-id="ak0tot0">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          data-atomic-id="a1evdf0l">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-12"
          >
            <motion.div variants={fadeInUp} className="text-center space-y-4">
              <SectionLabel>Achievements</SectionLabel>
              <h2
                className="font-space-grotesk font-bold text-4xl sm:text-5xl text-white tracking-tight"
                data-atomic-id="a1pxlnl3">
                Awards and recognition
              </h2>
              <p
                className="text-white/40 max-w-xl mx-auto leading-relaxed"
                data-atomic-id="a1yr6ten">
                Milestones from hackathons, competitive programming, and community leadership.
              </p>
            </motion.div>

            {/* Bento-style grid */}
            <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {achievements.map((ach, i) => {
                const Icon = ach.icon;
                const isLarge = i === 0;
                return (
                  <motion.div
                    key={ach.id}
                    variants={fadeInUp}
                    whileHover={shouldReduce ? {} : { y: -4, scale: 1.01 }}
                    transition={{ duration: 0.25 }}
                    className={`rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.05] to-transparent p-6 shadow-[0_2px_8px_rgba(0,0,0,0.3)] ${isLarge ? "md:col-span-2 lg:col-span-1" : ""}`}
                  >
                    <div
                      className="flex items-start gap-4"
                      data-atomic-id="a3xrtn"
                      data-atomic-instance={i}>
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${ach.color}15`, border: `1px solid ${ach.color}30` }}
                        data-atomic-id="a4d3xxa"
                        data-atomic-instance={i}>
                        <Icon size={20} style={{ color: ach.color }} />
                      </div>
                      <div
                        className="flex-1 min-w-0"
                        data-atomic-id="a4eis1s"
                        data-atomic-instance={i}>
                        <div
                          className="flex items-start justify-between gap-2 mb-1"
                          data-atomic-id="a1v8urn"
                          data-atomic-instance={i}>
                          <h3
                            className="font-space-grotesk font-semibold text-white text-sm leading-snug"
                            data-atomic-id="aqprwn2"
                            data-atomic-instance={i}>{ach.title}</h3>
                        </div>
                        <p
                          className="text-xs font-medium mb-2"
                          style={{ color: ach.color }}
                          data-atomic-id="a2a8wuq"
                          data-atomic-instance={i}>{ach.org}</p>
                        <p
                          className="text-white/45 text-xs leading-relaxed"
                          data-atomic-id="a2a8yj8"
                          data-atomic-instance={i}>{ach.description}</p>
                        <span
                          className="inline-block mt-3 text-[11px] text-white/25 font-mono"
                          data-atomic-id="a1tj8r2w"
                          data-atomic-instance={i}>{ach.year}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>
      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="relative z-10 py-24 md:py-32 bg-gradient-to-b from-transparent via-[#1a1a2e]/20 to-transparent"
        data-atomic-id="a14b8vsf">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          data-atomic-id="a9hfr4">
          <div
            className="grid lg:grid-cols-2 gap-16 items-start"
            data-atomic-id="a1pp43er">
            {/* Left */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp}>
                <SectionLabel>Contact</SectionLabel>
                <h2
                  className="font-space-grotesk font-bold text-4xl sm:text-5xl text-white tracking-tight text-balance"
                  data-atomic-id="a1ms8esn">
                  Let us build something{" "}
                  <span
                    className="bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] bg-clip-text text-transparent"
                    data-atomic-id="ag8ikbo">
                    intelligent
                  </span>
                </h2>
              </motion.div>

              <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed">
                Whether you have a project in mind, want to discuss AI/ML opportunities, or just want to connect — my inbox is always open.
              </motion.p>

              <motion.div variants={staggerContainer} className="space-y-4">
                {[
                  { icon: Mail, label: "Email", value: brandEmail, href: `mailto:${brandEmail}` },
                  { icon: Github, label: "GitHub", value: "github.com/asadishfaq", href: brandGithub },
                  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/asadishfaq", href: brandLinkedin },
                ].map((item, __atomicIdx) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.label}
                      variants={fadeInUp}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      whileHover={shouldReduce ? {} : { x: 4 }}
                      className="flex items-center gap-4 p-4 rounded-xl border border-white/8 bg-white/[0.03] hover:border-[#00d4ff]/30 hover:bg-[#00d4ff]/5 transition-all duration-200 group"
                    >
                      <div
                        className="w-10 h-10 rounded-lg bg-[#00d4ff]/10 border border-[#00d4ff]/20 flex items-center justify-center shrink-0"
                        data-atomic-id="a14dz78a"
                        data-atomic-instance={__atomicIdx}>
                        <Icon size={18} className="text-[#00d4ff]" />
                      </div>
                      <div data-atomic-id="a14fe1cs" data-atomic-instance={__atomicIdx}>
                        <div
                          className="text-xs text-white/30 mb-0.5"
                          data-atomic-id="a1ezjlsv"
                          data-atomic-instance={__atomicIdx}>{item.label}</div>
                        <div
                          className="text-white/70 text-sm group-hover:text-[#00d4ff] transition-colors duration-200"
                          data-atomic-id="a1f0yfxd"
                          data-atomic-instance={__atomicIdx}>{item.value}</div>
                      </div>
                      <ExternalLink size={14} className="text-white/20 group-hover:text-[#00d4ff]/60 ml-auto transition-colors duration-200" />
                    </motion.a>
                  );
                })}
              </motion.div>
            </motion.div>

            {/* Right — contact form */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div
                className="rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.05] to-transparent p-8 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
                data-atomic-id="areworz">
                {formSent ? (
                  <div className="text-center py-12 space-y-4" data-atomic-id="a5xjkn9">
                    <div
                      className="w-16 h-16 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/20 flex items-center justify-center mx-auto"
                      data-atomic-id="a5yokfc">
                      <CheckCircle size={28} className="text-[#00d4ff]" />
                    </div>
                    <h3
                      className="font-space-grotesk font-semibold text-white text-xl"
                      data-atomic-id="a8si1tu">Message sent!</h3>
                    <p className="text-white/40 text-sm" data-atomic-id="a6q21x5">Thanks for reaching out. I will get back to you soon.</p>
                    <button
                      onClick={() => setFormSent(false)}
                      className="text-[#00d4ff] text-sm hover:underline"
                      data-atomic-id="a17lcwdj">
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleFormSubmit}
                    className="space-y-5"
                    data-atomic-id="anp88s1">
                    <h3
                      className="font-space-grotesk font-semibold text-white text-xl mb-6"
                      data-atomic-id="a1fuxcjf">Send a message</h3>

                    <div className="space-y-1.5" data-atomic-id="a6n9ymd">
                      <label
                        className="text-xs text-white/40 font-medium uppercase tracking-wider"
                        data-atomic-id="aelq6md">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={contactForm.name}
                        onChange={handleFormChange}
                        required
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#00d4ff]/40 focus:bg-[#00d4ff]/5 transition-all duration-200"
                        data-atomic-id="a1l9pk7r" />
                    </div>

                    <div className="space-y-1.5" data-atomic-id="a6oosqv">
                      <label
                        className="text-xs text-white/40 font-medium uppercase tracking-wider"
                        data-atomic-id="a4nuzbb">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={contactForm.email}
                        onChange={handleFormChange}
                        required
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#00d4ff]/40 focus:bg-[#00d4ff]/5 transition-all duration-200"
                        data-atomic-id="a1bbucwp" />
                    </div>

                    <div className="space-y-1.5" data-atomic-id="a6q3mvd">
                      <label
                        className="text-xs text-white/40 font-medium uppercase tracking-wider"
                        data-atomic-id="a1tr3tzd">Message</label>
                      <textarea
                        name="message"
                        value={contactForm.message}
                        onChange={handleFormChange}
                        required
                        rows={5}
                        placeholder="Tell me about your project or opportunity..."
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#00d4ff]/40 focus:bg-[#00d4ff]/5 transition-all duration-200 resize-none"
                        data-atomic-id="a118uguh" />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={shouldReduce ? {} : { scale: 1.02 }}
                      whileTap={shouldReduce ? {} : { scale: 0.98 }}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] text-white font-semibold text-sm hover:shadow-[0_0_32px_rgba(0,212,255,0.35)] transition-all duration-300"
                    >
                      Send Message
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}