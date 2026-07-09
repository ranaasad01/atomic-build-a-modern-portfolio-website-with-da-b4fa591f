"use client";

import { motion } from "framer-motion";
import { Download, Mail, Phone, MapPin, ExternalLink, Code2, Briefcase } from 'lucide-react';
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/motion";
import { brandName, brandEmail, brandGithub, brandLinkedin } from "@/lib/data";

const education = {
  degree: "Bachelor of Science in Artificial Intelligence",
  institution: "The Islamia University of Bahawalpur",
  location: "Bahawalpur, Pakistan",
  period: "Feb 2021 – Jan 2025",
  cgpa: "3.42 / 4.0",
  coursework: [
    "Programming Fundamentals",
    "Programming for AI",
    "Knowledge Representation & Reasoning",
    "Artificial Neural Networks",
    "Machine Learning",
    "Computer Vision",
    "Natural Language Processing",
  ],
};

const experience = [
  {
    title: "Associate Software Engineer (AI)",
    company: "Datics AI",
    location: "Lahore, Pakistan",
    period: "May 2025 – Present",
    bullets: [
      "Worked on Marketverse, integrated CopilotKit for intelligent UI interactions and Chat Iris Experience, enabling dynamic chat experiences.",
      "Worked on Tito Project of AI agents, implemented CopilotKit shared state for frontend and backend integration.",
      "Contributed to the integration of AWS Strands in AGUI for enhanced agentic UI capabilities.",
    ],
  },
];

const projects = [
  {
    title: "Full-Stack AI Agent App with LangGraph",
    tech: ["LangGraph", "FastAPI", "Next.js", "CopilotKit", "Python"],
    description:
      "Built an end-to-end AI app with LangGraph agent backend using FastAPI (data APIs as tools) and Next.js frontend integrated with CopilotKit CoAgents.",
  },
  {
    title: "AI-Generated vs. Human Written Text Detection",
    tech: ["Python", "Hugging Face Transformers", "Streamlit"],
    description:
      "Fine-tuned BERT models to distinguish between AI-generated and human-written text with high accuracy.",
  },
  {
    title: "Research PDF Bot",
    tech: ["Python", "LangChain", "Google Gemini", "Chroma", "Gradio", "FPDF"],
    description:
      "Built an AI chatbot for interactive research paper exploration, supporting PDF uploads and precise Q&A.",
  },
  {
    title: "Traffic Sign Recognition System",
    tech: ["Python", "Scikit-learn", "OpenCV"],
    description:
      "Developed a traffic sign recognition system using HOG for feature extraction and SVM for classification.",
  },
  {
    title: "Movie Analytics Dashboard",
    tech: ["Python", "Pandas", "Streamlit", "Plotly Express"],
    description:
      "Developed an interactive dashboard for exploring movie datasets with dynamic search and visualization.",
  },
];

const skillGroups = [
  { label: "Programming Languages", skills: ["Python", "JavaScript"] },
  { label: "Machine Learning", skills: ["Regression", "SVM", "Decision Trees", "K-Means", "KNN"] },
  {
    label: "Deep Learning",
    skills: ["CNN", "RNN", "LSTMs", "Data Augmentation", "Model Optimization"],
  },
  {
    label: "Generative AI",
    skills: ["LLMs", "LangGraph", "LangChain", "CrewAI", "GPT-4", "Claude", "Llama", "Stable Diffusion", "RAG", "MCP"],
  },
  { label: "NLP", skills: ["Transformers", "Hugging Face", "SpaCy", "Gensim"] },
  { label: "Backend & APIs", skills: ["FastAPI", "Streamlit", "RESTful APIs"] },
  { label: "Frontend", skills: ["React", "Next.js"] },
  { label: "ML/DL Frameworks", skills: ["TensorFlow", "PyTorch", "Hugging Face"] },
  {
    label: "Deployment & Tools",
    skills: ["Git", "Microsoft Azure", "AWS SageMaker", "Docker", "Kubernetes", "MLflow"],
  },
];

const achievements = [
  "Data Science Lead at ACM Chapter IUB",
  "Ranked 72nd in MIT Informatics Tournament Winter Contest",
  "Ranked 102nd Globally in UC Berkeley CALICO Coding Competition",
  "Winner of the Stable Video 24-hour Hackathon",
  "Winner of the Gemini Ultra 1.0 Hackathon",
];

export default function ResumePage() {
  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-[#00d4ff]/5 rounded-full blur-3xl" />
          <div className="absolute top-20 right-1/4 w-72 h-72 bg-[#7b2ff7]/5 rounded-full blur-3xl" />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <motion.div variants={fadeInUp} className="mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/20 text-[#00d4ff] text-xs font-medium tracking-wider uppercase">
              <Download size={12} />
              Curriculum Vitae
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-space-grotesk text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight"
          >
            Interactive{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] bg-clip-text text-transparent">
              Resume
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-white/60 text-lg mb-8 max-w-xl mx-auto"
          >
            A full overview of my education, experience, projects, skills, and achievements as an AI/ML Engineer.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] text-white font-semibold hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all duration-300 hover:scale-105"
            >
              <Download size={18} />
              Download PDF
            </button>
            <p className="text-white/40 text-sm">
              Use browser print → Save as PDF
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Resume Card */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-[#1a1a2e]/50 border border-white/10 rounded-2xl p-8 space-y-10 print:bg-white print:text-black print:border-gray-200">

            {/* ── Header ── */}
            <motion.div variants={fadeInUp} className="border-b border-white/10 pb-8 print:border-gray-200">
              <h2 className="font-space-grotesk text-3xl sm:text-4xl font-bold text-white print:text-black mb-1">
                {brandName}
              </h2>
              <p className="text-[#00d4ff] font-medium text-lg mb-4 print:text-rose-600">
                AI/ML Engineer
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-white/60 print:text-gray-600">
                <a
                  href={`mailto:${brandEmail}`}
                  className="flex items-center gap-1.5 hover:text-[#00d4ff] transition-colors print:text-gray-600"
                >
                  <Mail size={14} />
                  {brandEmail}
                </a>
                <span className="flex items-center gap-1.5">
                  <Phone size={14} />
                  +923088600653
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} />
                  Bahawalpur, Pakistan
                </span>
                <a
                  href={brandLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#00d4ff] transition-colors print:text-gray-600"
                >
                  <Briefcase size={14} />
                  LinkedIn
                  <ExternalLink size={11} />
                </a>
                <a
                  href={brandGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#00d4ff] transition-colors print:text-gray-600"
                >
                  <Code2 size={14} />
                  GitHub
                  <ExternalLink size={11} />
                </a>
              </div>
            </motion.div>

            {/* ── Education ── */}
            <motion.div variants={fadeInUp}>
              <h3 className="font-space-grotesk text-xl font-bold text-white print:text-black mb-4 border-l-2 border-[#00d4ff] pl-3">
                Education
              </h3>
              <div className="pl-3">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                  <div>
                    <p className="font-semibold text-white print:text-black">{education.degree}</p>
                    <p className="text-white/70 print:text-gray-600 text-sm">{education.institution} — {education.location}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[#00d4ff] text-sm font-medium print:text-rose-600">{education.period}</p>
                    <p className="text-white/60 print:text-gray-500 text-sm">CGPA: {education.cgpa}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-white/50 print:text-gray-500 text-xs uppercase tracking-wider mb-2">Relevant Coursework</p>
                  <div className="flex flex-wrap gap-2">
                    {education.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-2 py-0.5 rounded text-xs border border-[#00d4ff]/30 text-[#00d4ff]/80 bg-[#00d4ff]/5 print:border-rose-300 print:text-rose-700"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ── Experience ── */}
            <motion.div variants={fadeInUp}>
              <h3 className="font-space-grotesk text-xl font-bold text-white print:text-black mb-4 border-l-2 border-[#00d4ff] pl-3">
                Experience
              </h3>
              <div className="space-y-6 pl-3">
                {experience.map((exp) => (
                  <div key={exp.title}>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                      <div>
                        <p className="font-semibold text-white print:text-black">{exp.title}</p>
                        <p className="text-white/70 print:text-gray-600 text-sm">{exp.company} — {exp.location}</p>
                      </div>
                      <p className="text-[#00d4ff] text-sm font-medium shrink-0 print:text-rose-600">{exp.period}</p>
                    </div>
                    <ul className="space-y-1.5 mt-2">
                      {exp.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-white/70 print:text-gray-600">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00d4ff] shrink-0 print:bg-rose-500" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── Projects ── */}
            <motion.div variants={fadeInUp}>
              <h3 className="font-space-grotesk text-xl font-bold text-white print:text-black mb-4 border-l-2 border-[#00d4ff] pl-3">
                Projects
              </h3>
              <div className="space-y-4 pl-3">
                {projects.map((project) => (
                  <div key={project.title}>
                    <p className="font-semibold text-white print:text-black text-sm">{project.title}</p>
                    <p className="text-white/60 print:text-gray-600 text-sm mt-0.5">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-xs border border-[#7b2ff7]/40 text-[#7b2ff7]/90 bg-[#7b2ff7]/5 print:border-purple-300 print:text-purple-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── Technical Skills ── */}
            <motion.div variants={fadeInUp}>
              <h3 className="font-space-grotesk text-xl font-bold text-white print:text-black mb-4 border-l-2 border-[#00d4ff] pl-3">
                Technical Skills
              </h3>
              <div className="space-y-3 pl-3">
                {skillGroups.map((group) => (
                  <div key={group.label} className="flex flex-col sm:flex-row sm:items-start gap-2">
                    <span className="text-white/50 print:text-gray-500 text-xs font-medium uppercase tracking-wider w-40 shrink-0 pt-0.5">
                      {group.label}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded text-xs border border-[#00d4ff]/30 text-[#00d4ff]/80 bg-[#00d4ff]/5 print:border-rose-300 print:text-rose-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── Achievements ── */}
            <motion.div variants={fadeInUp}>
              <h3 className="font-space-grotesk text-xl font-bold text-white print:text-black mb-4 border-l-2 border-[#00d4ff] pl-3">
                Achievements
              </h3>
              <ul className="space-y-2 pl-3">
                {achievements.map((achievement) => (
                  <li key={achievement} className="flex items-start gap-2 text-sm text-white/70 print:text-gray-600">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00d4ff] shrink-0 print:bg-rose-500" />
                    {achievement}
                  </li>
                ))}
              </ul>
            </motion.div>

          </div>
        </motion.div>
      </section>
    </div>
  );
}
