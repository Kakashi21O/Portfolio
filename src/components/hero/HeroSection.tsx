"use client";

import { useCallback } from "react";
import { motion, Variants } from "framer-motion";
import { Eye } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";
import dynamic from "next/dynamic";
import { AnimatedBackground } from "./AnimatedBackground";
import { TypewriterText } from "./TypewriterText";
import { MagneticWrapper } from "@/components/cursor/MagneticWrapper";
import { publicPath } from "@/lib/utils";
import { useIsMobile } from "@/hooks/useIsMobile";

const Hero3DObject = dynamic(
  () => import("./Hero3DObject").then((mod) => mod.Hero3DObject),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[380px] sm:h-[420px] lg:h-[580px] flex items-center justify-center" />
    ),
  }
);

const socialLinks = [
  { icon: FaGithub,   href: "https://github.com/Kakashi21O",                 label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/mantu-yadavo1",     label: "LinkedIn" },
  { icon: FaTwitter,  href: "https://x.com/nova12O",                         label: "Twitter" },
  { icon: FaEnvelope, href: "https://mail.google.com/mail/u/0/?fs=1&tf=cm&to=kakashi7gamer@gmail.com&su=About%20Your%20Portfolio", label: "Email" },
];

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 280, damping: 22 } },
};

export function HeroSection() {
  const scrollDown = () =>
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  const isMobile = useIsMobile();

  const scrollToProjects = useCallback(() => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-start sm:items-center justify-center overflow-hidden"
    >
      <AnimatedBackground />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 pt-14 pb-12 sm:pt-16 md:pt-20 lg:py-0 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-16 items-center">

        {/* ── Left: Content ── */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center lg:items-start lg:text-left order-1"
        >
          {/* Greeting chip */}
          <motion.div variants={item} className="mb-5 sm:mb-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Available for hire
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={item}
            className="text-[clamp(4.25rem,18vw,6.5rem)] md:text-7xl lg:text-8xl font-extrabold tracking-tight mt-2 mb-6 leading-[1.08]"
          >
            <span className="bg-gradient-to-br from-white via-white/90 to-primary/60 bg-clip-text text-transparent">
              Mantu
            </span>{" "}
            <br className="hidden lg:block" />
            <span className="bg-gradient-to-br from-primary via-primary/80 to-white/60 bg-clip-text text-transparent">
              Yadav
            </span>
          </motion.h1>

          {/* Typewriter */}
          <motion.div variants={item} className="mb-6">
            <TypewriterText />
          </motion.div>

          {/* Mobile 3D Visual (between description and CTAs) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, type: "spring", stiffness: 80 }}
            className="lg:hidden w-full mb-6"
          >
            <Hero3DObject />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={item} className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-10">
            <MagneticWrapper>
              <button
                onClick={scrollToProjects}
                className="group relative inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 sm:px-8 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40 hover:scale-[1.03] active:scale-[0.98]"
              >
                View Projects
                <span className="absolute inset-0 rounded-full ring-1 ring-primary/50" />
              </button>
            </MagneticWrapper>
            <MagneticWrapper>
              <a
                href={publicPath("/resume/Mantu-Yadav-Resume.pdf")}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-white/5 px-6 sm:px-8 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-white/10 hover:border-primary/50 active:scale-[0.98]"
              >
                View Resume
              </a>
            </MagneticWrapper>
          </motion.div>

          {/* Social Icons */}
          <motion.div variants={item} className="flex gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <MagneticWrapper key={label} strength={20}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/5 text-muted-foreground backdrop-blur-sm transition-all hover:border-primary/60 hover:bg-primary/10 hover:text-primary hover:scale-110"
                >
                  <Icon size={18} />
                </a>
              </MagneticWrapper>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right: 3D Visual (Desktop) ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, type: "spring", stiffness: 80 }}
          className="hidden lg:flex order-2 justify-center w-full"
        >
          <Hero3DObject />
        </motion.div>
      </div>

      {/* Scroll indicator - hidden on mobile via CSS */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group max-md:hidden"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-7 w-5 items-start justify-center rounded-full border border-border/60 pt-1.5"
        >
          <div className="h-1.5 w-1 rounded-full bg-primary" />
        </motion.div>
      </motion.button>
    </section>
  );
}
