"use client";

import { motion } from "framer-motion";
import { Trophy, Award, Star, Users, Code, Medal } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const achievements = [
  {
    id: 1,
    title: "Winner — Stable Video 24-Hour Hackathon",
    category: "Hackathon",
    icon: "Trophy",
    date: "2024",
    description:
      "Won the Stable Video 24-hour hackathon, competing against teams from across the region. Built an innovative AI-powered video generation application leveraging Stable Diffusion and Runway ML within the time constraint.",
    highlights: [
      "1st place finish",
      "24-hour time constraint",
      "AI video generation",
      "Stable Diffusion + Runway ML",
    ],
    color: "cyan",
  },
  {
    id: 2,
    title: "Winner — Gemini Ultra 1.0 Hackathon",
    category: "Hackathon",
    icon: "Trophy",
    date: "2024",
    description:
      "Won the Gemini Ultra 1.0 Hackathon by building a cutting-edge application powered by Google's Gemini Ultra model. Demonstrated advanced prompt engineering, multimodal capabilities, and production-ready deployment.",
    highlights: [
      "1st place finish",
      "Google Gemini Ultra integration",
      "Multimodal AI application",
      "Production deployment",
    ],
    color: "purple",
  },
  {
    id: 3,
    title: "Ranked 102nd Globally — UC Berkeley CALICO",
    category: "Competitive Programming",
    icon: "Code",
    date: "2024",
    description:
      "Achieved a global ranking of 102nd in the UC Berkeley CALICO Coding Competition, competing against thousands of participants worldwide. Demonstrated strong algorithmic problem-solving and data structures knowledge.",
    highlights: [
      "Top 102 globally",
      "UC Berkeley organized",
      "Algorithmic problem solving",
      "International competition",
    ],
    color: "blue",
  },
  {
    id: 4,
    title: "Ranked 72nd — MIT Informatics Tournament",
    category: "Competitive Programming",
    icon: "Code",
    date: "2024",
    description:
      "Secured 72nd place in the MIT Informatics Tournament Winter Contest, showcasing expertise in advanced algorithms, dynamic programming, and computational thinking at an elite academic competition.",
    highlights: [
      "Top 72 ranking",
      "MIT organized",
      "Winter Contest",
      "Advanced algorithms",
    ],
    color: "green",
  },
  {
    id: 5,
    title: "Data Science Lead — ACM Chapter IUB",
    category: "Leadership",
    icon: "Users",
    date: "2022 – 2024",
    description:
      "Served as Data Science Lead at the ACM Chapter of The Islamia University of Bahawalpur. Organized workshops, seminars, and hands-on sessions on machine learning, data science, and AI for 100+ students.",
    highlights: [
      "Led Data Science division",
      "100+ students mentored",
      "Workshops & seminars",
      "Community building",
    ],
    color: "orange",
  },
];

// ─── Color Maps ──────────────────────────────────────────────────────────────

const colorMap: Record<
  string,
  { border: string; bg: string; text: string; glow: string; iconBg: string }
> = {
  cyan: {
    border: "border-[#00d4ff]/40",
    bg: "bg-[#00d4ff]/10",
    text: "text-[#00d4ff]",
    glow: "shadow-[0_0_24px_rgba(0,212,255,0.15)]",
    iconBg: "from-[#00d4ff] to-[#0099bb]",
  },
  purple: {
    border: "border-[#7b2ff7]/40",
    bg: "bg-[#7b2ff7]/10",
    text: "text-[#a855f7]",
    glow: "shadow-[0_0_24px_rgba(123,47,247,0.15)]",
    iconBg: "from-[#7b2ff7] to-[#5b1fd7]",
  },
  blue: {
    border: "border-blue-400/40",
    bg: "bg-blue-400/10",
    text: "text-blue-400",
    glow: "shadow-[0_0_24px_rgba(96,165,250,0.15)]",
    iconBg: "from-blue-500 to-blue-700",
  },
  green: {
    border: "border-green-400/40",
    bg: "bg-green-400/10",
    text: "text-green-400",
    glow: "shadow-[0_0_24px_rgba(74,222,128,0.15)]",
    iconBg: "from-green-500 to-green-700",
  },
  orange: {
    border: "border-orange-400/40",
    bg: "bg-orange-400/10",
    text: "text-orange-400",
    glow: "shadow-[0_0_24px_rgba(251,146,60,0.15)]",
    iconBg: "from-orange-500 to-orange-700",
  },
};

const categoryColorMap: Record<string, string> = {
  Hackathon: "bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/20",
  "Competitive Programming": "bg-blue-400/10 text-blue-400 border border-blue-400/20",
  Leadership: "bg-orange-400/10 text-orange-400 border border-orange-400/20",
};

// ─── Icon Resolver ───────────────────────────────────────────────────────────

function AchievementIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "Trophy":
      return <Trophy className={className} />;
    case "Code":
      return <Code className={className} />;
    case "Users":
      return <Users className={className} />;
    case "Award":
      return <Award className={className} />;
    case "Star":
      return <Star className={className} />;
    case "Medal":
      return <Medal className={className} />;
    default:
      return <Award className={className} />;
  }
}

// ─── Stats ───────────────────────────────────────────────────────────────────

const stats = [
  {
    id: "hackathon",
    icon: Trophy,
    value: "2×",
    title: "Hackathon Winner",
    label: "International competitions",
    color: "text-[#00d4ff]",
    bg: "bg-[#00d4ff]/10",
  },
  {
    id: "calico",
    icon: Medal,
    value: "#102",
    title: "Top 102 Global",
    label: "UC Berkeley CALICO",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    id: "mit",
    icon: Star,
    value: "#72",
    title: "Top 72 MIT",
    label: "MIT Informatics Tournament",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    id: "acm",
    icon: Users,
    value: "Lead",
    title: "ACM Lead",
    label: "Data Science Chapter IUB",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
];

// ─── Page ────────────────────────────────────────────────────────────────────

export default function AchievementsPage() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-72 h-72 rounded-full bg-[#00d4ff]/8 blur-[100px]" />
          <div className="absolute top-32 right-1/4 w-80 h-80 rounded-full bg-[#7b2ff7]/8 blur-[120px]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-40 rounded-full bg-[#00d4ff]/5 blur-[80px]" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="flex justify-center">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/60 uppercase tracking-widest">
                <Trophy size={12} className="text-[#00d4ff]" />
                Recognition & Awards
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="font-space-grotesk text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
            >
              Achievements{" "}
              <span className="bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] bg-clip-text text-transparent">
                &amp; Awards
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUp}
              className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              Recognition across hackathons, competitive programming, and community leadership
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Stats Row ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.id}
                  variants={scaleIn}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center text-center gap-3 hover:border-white/20 transition-all duration-300"
                >
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                    <Icon size={20} className={stat.color} />
                  </div>
                  <div>
                    <p className={`font-space-grotesk text-2xl font-bold ${stat.color}`}>
                      {stat.value}
                    </p>
                    <p className="text-white/80 text-sm font-medium mt-0.5">{stat.title}</p>
                    <p className="text-white/40 text-xs mt-0.5">{stat.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Achievements Grid ── */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-5xl mx-auto">
          {/* Section header */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-10"
          >
            <h2 className="font-space-grotesk text-2xl sm:text-3xl font-bold text-white">
              All Achievements
            </h2>
            <p className="text-white/40 text-sm mt-2">
              A complete record of competitions, hackathons, and leadership roles.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {achievements.map((item) => {
              const colors = colorMap[item.color] ?? colorMap.cyan;
              const catColor =
                categoryColorMap[item.category] ??
                "bg-white/10 text-white/60 border border-white/10";

              return (
                <motion.div
                  key={item.id}
                  variants={scaleIn}
                  className={`bg-white/5 border border-white/10 rounded-2xl p-6 hover:${colors.border} ${colors.glow} transition-all duration-300 group flex flex-col gap-5`}
                >
                  {/* Top row: category badge + date */}
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${catColor}`}
                    >
                      {item.category}
                    </span>
                    <span className="text-xs text-white/40 font-mono bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                      {item.date}
                    </span>
                  </div>

                  {/* Icon + Title */}
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${colors.iconBg} flex items-center justify-center shadow-lg`}
                    >
                      <AchievementIcon name={item.icon} className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-space-grotesk text-base sm:text-lg font-semibold text-white leading-snug group-hover:text-[#00d4ff] transition-colors duration-200">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-white/50 text-sm leading-relaxed">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${colors.bg} ${colors.text} border ${colors.border}`}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
