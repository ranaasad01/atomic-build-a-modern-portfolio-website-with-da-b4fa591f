"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Code2 as Github, Briefcase as Linkedin, Mail, Heart } from 'lucide-react';
import { navLinks, brandName, brandTagline, brandEmail, brandGithub, brandLinkedin } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (pathname === "/" && href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getLinkHref = (href: string) => {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : `/${href}`;
    }
    return href;
  };

  const socials = [
    { icon: Github, href: brandGithub, label: "GitHub" },
    { icon: Linkedin, href: brandLinkedin, label: "LinkedIn" },
    { icon: Mail, href: `mailto:${brandEmail}`, label: "Email" },
  ];

  return (
    <footer className="relative border-t border-white/5 bg-[#0f0f0f]">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {/* Brand */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#7b2ff7] flex items-center justify-center text-xs font-bold text-white">
                AI
              </span>
              <span className="font-space-grotesk font-semibold text-white/90 text-sm">
                {brandName}
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Building intelligent systems at the intersection of AI, ML, and software engineering.
            </p>
          </motion.div>

          {/* Nav Links */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest">
              Navigation
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={getLinkHref(link.href)}
                    onClick={(e) => handleAnchorClick(e, link.href)}
                    className="text-sm text-white/50 hover:text-[#00d4ff] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Socials */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest">
              Connect
            </h3>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00d4ff] hover:border-[#00d4ff]/30 hover:bg-[#00d4ff]/5 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <p className="text-sm text-white/40">
              {brandEmail}
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="text-xs text-white/25">
            &copy; 2024 {brandName}. All rights reserved.
          </p>
          <p className="text-xs text-white/25 flex items-center gap-1">
            Built with <Heart size={10} className="text-[#7b2ff7]" /> using Next.js &amp; Framer Motion
          </p>
        </motion.div>
      </div>
    </footer>
  );
}