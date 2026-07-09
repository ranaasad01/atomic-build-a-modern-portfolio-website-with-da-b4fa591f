import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LocaleProvider from "@/components/LocaleProvider";
import LanguageToggle from "@/components/LanguageToggle";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  formatDetection: { telephone: false, date: false, email: false, address: false },
  title: "Muhammad Asad Ishfaq — AI/ML Engineer",
  description:
    "Portfolio of Muhammad Asad Ishfaq, an AI/ML Engineer specializing in LLMs, deep learning, NLP, and full-stack AI applications.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "LangGraph",
    "BERT",
    "NLP",
    "Deep Learning",
    "Muhammad Asad Ishfaq",
  ],
  authors: [{ name: "Muhammad Asad Ishfaq" }],
  openGraph: {
    title: "Muhammad Asad Ishfaq — AI/ML Engineer",
    description:
      "Portfolio showcasing AI, ML, and software engineering projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="bg-[#0f0f0f] text-white antialiased font-sans">
        <LocaleProvider>
          <LanguageToggle />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}