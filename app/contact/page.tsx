"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Code2, Briefcase, CheckCircle } from 'lucide-react';
import { fadeInUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/motion";
import { brandEmail, brandGithub, brandLinkedin } from "@/lib/data";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:border-[#00d4ff]/60 focus:outline-none focus:ring-1 focus:ring-[#00d4ff]/30 w-full transition-all duration-200";

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-[#00d4ff]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-32 right-1/4 w-80 h-80 bg-[#7b2ff7]/10 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div variants={fadeInUp} className="mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00d4ff]/20 bg-[#00d4ff]/5 text-[#00d4ff] text-sm font-medium">
              <Mail size={14} />
              Contact
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="font-space-grotesk text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            Let&apos;s{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] bg-clip-text text-transparent">
              Connect
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Have an exciting AI/ML project in mind? Looking for a collaborator on research or
            engineering? I&apos;d love to hear from you — let&apos;s build something intelligent together.
          </motion.p>
        </motion.div>
      </section>

      {/* ── Two-column layout ────────────────────────────────────────────── */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT — Contact info */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-8"
          >
            {/* Info card */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 space-y-6">
              <div>
                <h2 className="font-space-grotesk text-2xl font-bold text-white mb-3">
                  Get In Touch
                </h2>
                <p className="text-white/50 leading-relaxed">
                  I&apos;m always open to discussing new projects, research collaborations, or
                  opportunities in AI/ML engineering.
                </p>
              </div>

              {/* Contact details */}
              <ul className="space-y-4">
                <li className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-xl bg-[#00d4ff]/10 border border-[#00d4ff]/20 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-[#00d4ff]" />
                  </span>
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-widest mb-0.5">Email</p>
                    <a
                      href="mailto:ranaasad36793@gmail.com"
                      className="text-white/80 hover:text-[#00d4ff] transition-colors duration-200 text-sm"
                    >
                      ranaasad36793@gmail.com
                    </a>
                  </div>
                </li>

                <li className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-xl bg-[#7b2ff7]/10 border border-[#7b2ff7]/20 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-[#7b2ff7]" />
                  </span>
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-widest mb-0.5">Phone</p>
                    <span className="text-white/80 text-sm">+92 308 8600653</span>
                  </div>
                </li>

                <li className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-xl bg-[#00d4ff]/10 border border-[#00d4ff]/20 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-[#00d4ff]" />
                  </span>
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-widest mb-0.5">Location</p>
                    <span className="text-white/80 text-sm">Bahawalpur / Lahore, Pakistan</span>
                  </div>
                </li>
              </ul>

              {/* Social links */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={brandGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-[#00d4ff] hover:border-[#00d4ff]/30 hover:shadow-[0_0_16px_rgba(0,212,255,0.15)] transition-all duration-200 text-sm font-medium"
                >
                  <Code2 size={16} />
                  GitHub
                </a>
                <a
                  href={brandLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-[#7b2ff7] hover:border-[#7b2ff7]/30 hover:shadow-[0_0_16px_rgba(123,47,247,0.15)] transition-all duration-200 text-sm font-medium"
                >
                  <Briefcase size={16} />
                  LinkedIn
                </a>
                <a
                  href="mailto:ranaasad36793@gmail.com"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-[#00d4ff] hover:border-[#00d4ff]/30 hover:shadow-[0_0_16px_rgba(0,212,255,0.15)] transition-all duration-200 text-sm font-medium"
                >
                  <Mail size={16} />
                  Email
                </a>
              </div>
            </div>

            {/* Animated location card */}
            <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] p-8 overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#00d4ff]/10 rounded-full blur-[60px] pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#7b2ff7]/10 rounded-full blur-[60px] pointer-events-none" />

              <div className="relative flex items-start gap-5">
                <div className="relative flex-shrink-0">
                  <span className="text-4xl">📍</span>
                  {/* Pulsing dot */}
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00d4ff] opacity-60" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00d4ff]" />
                  </span>
                </div>
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-widest mb-1">Currently based in</p>
                  <h3 className="font-space-grotesk text-xl font-bold text-white mb-1">Lahore, Pakistan</h3>
                  <p className="text-white/50 text-sm">Open to remote opportunities worldwide</p>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-green-400 text-xs font-medium">Available for new projects</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Contact form */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <h2 className="font-space-grotesk text-2xl font-bold text-white mb-6">
                Send a Message
              </h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col items-center justify-center py-16 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
                    <CheckCircle size={32} className="text-green-400" />
                  </div>
                  <h3 className="font-space-grotesk text-xl font-bold text-white">
                    Message Sent!
                  </h3>
                  <p className="text-white/50 max-w-xs">
                    I&apos;ll get back to you soon. Thanks for reaching out!
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-2 px-5 py-2 rounded-xl border border-white/10 bg-white/5 text-white/60 hover:text-white hover:border-white/20 transition-all duration-200 text-sm"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs text-white/40 uppercase tracking-widest" htmlFor="name">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs text-white/40 uppercase tracking-widest" htmlFor="email">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-white/40 uppercase tracking-widest" htmlFor="subject">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="What's this about?"
                      value={form.subject}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-white/40 uppercase tracking-widest" htmlFor="message">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell me about your project or idea..."
                      value={form.message}
                      onChange={handleChange}
                      className={inputClass + " resize-none"}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#7b2ff7] text-white font-semibold text-sm hover:shadow-[0_0_28px_rgba(0,212,255,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
